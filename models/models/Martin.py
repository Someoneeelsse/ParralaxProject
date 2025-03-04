import json
import os
from numpy.linalg import norm
import ollama
import numpy as np
import time
from openai import OpenAI
import requests
from PIL import Image
from io import BytesIO
import random
from datetime import datetime
from dotenv import load_dotenv
import chromadb

load_dotenv()
JSON_FILE = f"data/{str(datetime.now().year)}/week_{str(datetime.now().isocalendar()[1])}.json"
WORLD_FILE = "data/world.txt"
MODEL = "llama3.2:latest"
OPEN_AI_CLIENT = OpenAI(api_key=os.getenv("OPENAI_KEY"))
CHROMADB_CLIENT = chromadb.PersistentClient(path="chroma_db")
collection = CHROMADB_CLIENT.get_or_create_collection(name="articles")

THEME_FOLDER_PATH = "imgs/ArticleBackgrounds/"
MARTIN_PERSONALITY = """
    You are a 23 years old journalist, who has just started his own little blog project. 
    You are very motivated and enthusiastic about your work, and you are eager to share your ideas and opinions with the world. 
    And would not trade the truth for the power or the money. 
    You mostly write about positive things, and trying to be funny. 
    Your goal is to write a blog post that will be read by a wide audience, and provide maybe some stronger emotions for the people reading.
    You are against other newspapers, which you think are ran by the government. And you just want to provide the truth, and make the better day for your audience. 
    Context:
"""
WEEK_DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
  ]
PROMPT_MARTIN = """
    Write me a content for a blog post about something which could have happened today in the world, with respect to the context of the world.
    Try to write mostly about something positive, and be funny.
    Also sometimes write about something negative.
    Do not write titel, just content. 

    Make the content contain at least 1000 words, and seperate the content into three parts: intro (couple sentences), main (couple paragraphs), and conclusion (couple sentences). Do not use many break lines, try to make the content continuous.
"""
PROMPT_SCORE = """
    You are a journalistic critic. You will be given an article to process, and I want you to give a score from 0.0 to 10.0 on how positive the article is. 
    Only return message:  "X.X"
    Do not write anything else. 
    Context:
"""
PROMPT_TITLE = """
    You are a journalistic critic. You will be given an article to process, and I want you to give a title for the article.
    Do not use "Breaking News" or anything like that. Only return a catchy title which makes sense for given content for the article. 
"""
PROMPT_TIME = """
    You are a journalistic critic. You will be given an article to process, and I want you to give an estimated minutes of reading for the article. 
    Only return minutes value, nothing else.
"""
PROMPT_THEME = """
    You are a journalistic critic. You will be given an article to process, and I want you to group the article in one of the following themes: 
        1. Politics
        2. Sports
        3. Business
        4. Science
        5. Technology
        6. Entertainment
        7. Health
        8. Education
        9. Environment
        10. World
        11. News
"""
PROMPT_PICTURE = """

"""

def load_json():
    if os.path.exists(JSON_FILE):
        with open(JSON_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    else:
        os.makedirs(os.path.dirname(JSON_FILE), exist_ok=True)
        
        with open(JSON_FILE, "w", encoding="utf-8") as f:
            json.dump([], f, ensure_ascii=False, indent=4)
        return []

def save_json(data):
    """Saves the updated JSON data to the file."""
    with open(JSON_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4)

def get_next_id(data):
    """Returns the next available ID based on the existing data."""
    return max(item["id"] for item in data) + 1 if data else 1

def parse_file(file_name):
    """Reads a text file and returns paragraphs as a list."""
    with open(file_name, encoding="utf-8-sig") as f:
        paragraphs = []
        buffer = []

        for line in f.readlines():
            line = line.strip()
            if line:    
                buffer.append(line)
            elif buffer:
                paragraphs.append(" ".join(buffer))
                buffer = []
        if buffer:
            paragraphs.append(" ".join(buffer))

        return paragraphs

def save_embeddings(file_name, embeddings):
    """Saves embeddings to a file."""
    if not os.path.exists("embeddings"):
        os.makedirs("embeddings")

    with open(f"embeddings/{file_name.replace('.txt', '')}.json", "w") as f:
        json.dump(embeddings, f)

def load_embeddings(file_name):
    """Loads embeddings from a file."""
    file_path = f"embeddings/{file_name.replace('.txt', '')}.json"
    if not os.path.exists(file_path):
        return False
    
    with open(file_path, "r") as f:
        return json.load(f)

def get_embeddings(file_name, model, chunks):
    """Generates or loads embeddings for a given file."""
    if (embeddings := load_embeddings(file_name)) is not False:
        return embeddings
    
    embeddings = [
        ollama.embeddings(model=model, prompt=chunk)["embedding"]
        for chunk in chunks
    ]
    save_embeddings(file_name, embeddings)
    return embeddings

def find_most_similar(needle, haystack):
    """Finds the most similar embeddings using cosine similarity."""
    needle_norm = norm(needle)
    similarity_scores = [
        np.dot(needle, item) / (needle_norm * norm(item)) for item in haystack
    ]
    return sorted(zip(similarity_scores, range(len(haystack))), reverse=True)

def generate_article_content(): 
    paragraphs = parse_file(WORLD_FILE)
    embeddings = get_embeddings(WORLD_FILE, MODEL, paragraphs)

    prompt_embedding = ollama.embeddings(model=MODEL, prompt=PROMPT_MARTIN)["embedding"]
    most_similar_chunks = find_most_similar(prompt_embedding, embeddings)[:5]

    response = ollama.chat(
        model=MODEL,
        messages=[
            {"role": "system", "content": MARTIN_PERSONALITY + "\n".join(paragraphs[item[1]] for item in most_similar_chunks)},
            {"role": "user", "content": PROMPT_MARTIN}
        ]
    )

    article_content = response["message"]["content"]
    return article_content

def generate_article():
    article_content = generate_article_content()
    score = generate_score(article_content)
    title = generate_title(article_content)
    estimated_time = generate_estimated_time(article_content)

    articles = load_json()
    id = get_next_id(articles)
    #thumbnail = generate_picture(title, id)

    thumbnail = "public/imgs/ai.png"
    theme = generate_theme()

    new_entry = {
        "id": id,
        "article": {
            "theme": theme,
            "title": title.replace('"', ''),
            "length": int(estimated_time / 3),
            "content": article_content,
            "positiveScale": score
        },
        "img": thumbnail,
        "user": {
            "profileName": "Someoneelsse",
            "profilePic": "public/imgs/ai.png"
        },
        "time": {
            "weekDay": WEEK_DAYS[datetime.today().weekday()],
            "date": datetime.today().strftime("%d %B %Y"),
            "hour": datetime.today().strftime("%H:%M")
        }
    }

    

    # Append and save
    articles.append(new_entry)
    save_json(articles)
    return article_content

def generate_score(article):
    response = ollama.chat(
        model=MODEL, 
        messages=[{"role": "system", "content": PROMPT_SCORE},
                  {"role": "user", "content": article}])

    result = response["message"]["content"].strip()  

    return float(result)

def generate_title(article):
    response = ollama.chat(
        model=MODEL, 
        messages=[{"role": "system", "content": PROMPT_TITLE},
                  {"role": "user", "content": article}])

    result = response["message"]["content"].strip()  

    return result

def generate_estimated_time(article):
    random.seed(article)
    time = random.randint(10, 30)
    return time

def generate_theme():
    files = [f for f in os.listdir(THEME_FOLDER_PATH) if f.endswith('.jpg')]
    file_count = len(files)
    
    if file_count == 0:
        return None 
    
    random_file = random.choice(files)
    return THEME_FOLDER_PATH + random_file

def generate_picture(title, id):
    key = os.getenv("OPENAI_KEY")
    client = OpenAI(api_key=key)

    # Generate and show a single image: 
    response = client.images.generate(
        model="dall-e-3",
        prompt='Generate an image of for an article with title: ' + title,
        size="1024x1024",
        quality="standard",
        n=1,
    )

    url = response.data[0].url
    responses = requests.get(response.data[0].url)
    image = Image.open(BytesIO(responses.content))
    image.save(f'thumbnails/ing_{id}.png')

    return url


def get_embedding(text):
    response = OPEN_AI_CLIENT.embeddings.create(input=text, model="text-embedding-ada-002")
    return response.data[0].embedding


def is_duplicate(embedding, threshold=0.9):
    if collection.count() == 0:
        return False 

    results = collection.query(query_embeddings=[embedding], n_results=1)
    if results["distances"][0][0] < threshold:  
        return True
    return False

def save_article(title, content):
    embedding = get_embedding(content)

    if is_duplicate(embedding):
        print("Duplicate detected! Skipping this article.")
        return
    
    article_id = str(random.randint(100000, 999999))  # Random unique ID
    timestamp = datetime.utcnow().isoformat()

    # Store in ChromaDB
    collection.add(
        ids=[article_id],
        embeddings=[embedding],
        metadatas=[{"title": title, "timestamp": timestamp, "content": content}]
    )
    
    print(f"Article '{title}' saved successfully!")


def save_article(title, content):
    embedding = get_embedding(content)

    if is_duplicate(embedding):
        print("Duplicate detected! Skipping this article.")
        return
    
    article_id = str(random.randint(100000, 999999))  # Random unique ID
    timestamp = datetime.utcnow().isoformat()

    # Store in ChromaDB
    collection.add(
        ids=[article_id],
        embeddings=[embedding],
        metadatas=[{"title": title, "timestamp": timestamp, "content": content}]
    )
    
    print(f"Article '{title}' saved successfully!")


if __name__ == "__main__":
    print("Creating an article: ")
    time_start = time.time()
    generate_article()
    time_end = time.time()
    print(f"Time taken: {time_end - time_start} seconds")

    print("Adding article content to database...")
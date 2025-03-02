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
from datetime import datetime, timedelta

JSON_FILE = f"data/{str(datetime.now().year)}/week_{str(datetime.now().isocalendar()[1])}.json"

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

def generate_article():

    article_content = "Hello World"
    score = 9.2
    title = "Testing"
    estimated_time = 3

    articles = load_json()
    print(articles)

    id = get_next_id(articles)
    
    thumbnail = "public/imgs/ai.png"
    theme = "Nope"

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
        }
    }




    # Append and save
    articles.append(new_entry)
    save_json(articles)

if __name__ == "__main__":
    generate_article()


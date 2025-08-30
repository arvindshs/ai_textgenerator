from flask import Flask,request, jsonify
from flask_cors import CORS
from transformers import pipeline
import torch
app = Flask(__name__)
CORS(app)

# Load a lightweight model
chatbot = pipeline("text-generation", model="distilgpt2")

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_input = data.get("message", "")
    response = chatbot(
    user_input,
    max_new_tokens=100,
    do_sample=True,
    top_k=50,
    top_p=0.95,
    pad_token_id=50256
)[0]["generated_text"]

    return jsonify({"reply": response})

if __name__ == "__main__":
    app.run(port=5000)

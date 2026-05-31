# AI Chat Application

A simple AI Chat Application built using Node.js, Express.js, HTML, CSS, and Google's Gemini API.

## Features

* Send prompts through a web interface
* Get AI-generated responses using Gemini 2.5 Flash
* Express.js backend API
* Simple and responsive frontend
* REST API integration with Gemini

## Tech Stack

* HTML
* CSS
* JavaScript
* Node.js
* Express.js
* Google Gemini API

## Project Structure

```
LLM_APP/
│
├── AiChat.js        # Gemini API integration
├── index.js         # Express server
├── index.html       # Frontend UI
├── style.css        # Styling
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

## Run the Backend

```bash
node index.js
```

Server runs on:

```
http://localhost:3000
```

## Open the Frontend

Open `index.html` in your browser or use Live Server.

## How It Works

1. User enters a prompt in the input box.
2. Frontend sends a POST request to the Express backend.
3. Backend forwards the prompt to Gemini API.
4. Gemini generates a response.
5. Response is displayed on the webpage.

## Example

**Input**

```
What is Artificial Intelligence?
```

**Output**

```
Artificial Intelligence is the simulation of human intelligence by machines to perform tasks such as learning, reasoning, and decision-making.
```

## Future Improvements

* Chat history
* Better UI/UX
* Dark mode
* Streaming responses
* User authentication
* Multiple AI model support

## Author

Sunny Kumar
ECE, NIT Silchar

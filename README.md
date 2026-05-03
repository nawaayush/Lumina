# Lumina Study AI 🎓

    An AI-powered study note generation platform built with React, TypeScript, and Tailwind CSS.

    ## 🚀 Quick Start

    ### 1. Clone and Install
    ```bash
    # Clone the repository
    git clone <your-repo-url>

    # Install dependencies
    npm install

    # Start development server
    npm run dev
    ```

    ### 2. AI Configuration (Hugging Face)
    This app uses the Hugging Face Inference API for free AI generation.
    1. Get a free API token from [Hugging Face Settings](https://huggingface.co/settings/tokens).
    2. Create a `.env` file in the root directory:
       ```env
       VITE_HUGGINGFACE_API_KEY=your_token_here
       ```
    3. Alternatively, you can enter the key directly in the app's Generator settings.

    ### 3. GitHub Deployment
    This project includes a GitHub Actions workflow for automatic deployment to GitHub Pages.
    1. Create a new repository on GitHub.
    2. Push your code:
       ```bash
       git init
       git add .
       git commit -m "Initial commit"
       git branch -M main
       git remote add origin <your-repo-url>
       git push -u origin main
       ```
    3. Go to **Settings > Pages** in your GitHub repo and set the source to **GitHub Actions**.
    4. To use the AI in production, add `VITE_HUGGINGFACE_API_KEY` to your **GitHub Repo Settings > Secrets and variables > Actions > Variables**.

    ### 4. Docker Deployment
    To run the application in a containerized environment:
    ```bash
    # Build the image
    docker build -t lumina-study .

    # Run the container
    docker run -p 8080:80 lumina-study
    ```

    ## 🛠️ Tech Stack
    - **Frontend**: React 19, Vite, TypeScript
    - **AI**: Hugging Face Inference API (Mistral-7B)
    - **Styling**: Tailwind CSS, Framer Motion
    - **UI Components**: Radix UI, Lucide Icons
    - **Charts**: Recharts
    - **Deployment**: GitHub Actions, Docker
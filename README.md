# NexFounders Studio

Describe a startup idea, hear six fictional AI leadership perspectives debate it, then build a website prototype and review it with simulated customers.

## Run on your desktop

[Download NexFounders Studio from GitHub](https://github.com/Nandhakishore7-A/nexfounders-studio/archive/refs/heads/main.zip). The studio runs on your own computer. Each fictional council member reads the earlier turns and responds in the animated conversation sidebar.

### Windows

Install and open Docker Desktop once. Extract the ZIP and double-click **Start Studio.cmd**. The launcher selects NVIDIA acceleration when Docker can access it and otherwise uses CPU inference. The first run downloads the model. Keep the launcher open during use.

### Other desktops or manual launch

1. Install and open [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Linux users can use Docker Engine with Compose).
2. On this repository, select **Code → Download ZIP**. Extract it and open a terminal in the folder containing `compose.yaml`.
3. Run:

   ```sh
   docker compose up
   ```

4. The first launch downloads Ollama and the Qwen model. When the terminal prints **Open http://127.0.0.1:3100**, open [NexFounders Studio](http://127.0.0.1:3100) in your browser. Leave the terminal running.

Setup includes the local AI engine. No API key or separate Node.js or Ollama installation is required. Allow several GB for the download and model. CPU generation can take several minutes. Stop with Ctrl+C. Run the same command to reopen the studio. The downloaded model stays cached.

## Try your first idea

Enter the audience and the problem, then select **Convene the council**. Edit the resulting brief and select **Build prototype**. Start with one customer reviewer before trying a larger batch. Reviewers assess the generated markup. Real customer demand still needs to be tested with people.

If the model download is interrupted, rerun `docker compose up` after reconnecting. If Docker reports insufficient memory, increase the memory available to Docker and restart. Keep the browser tab open to preserve your current session.

[Optional setup for existing Ollama users](QUICKSTART.md)

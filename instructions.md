# Maple Proxy

## Documentation

- [Maple Proxy README](https://github.com/MaplePrivacyLabs/Maple/blob/master/proxy/README.md) — the upstream project overview and configuration reference.

## What you get on StartOS

Maple Proxy runs as two containers on StartOS: the Rust API server (upstream image) and a bundled nginx-based chat web UI. It exposes two interfaces:

- **API** — an OpenAI-compatible endpoint (`/v1/chat/completions`, `/v1/models`, `/v1/embeddings`) you can point any OpenAI-compatible client at.
- **Web UI** — a built-in chat client that talks to the API for you, so you can use Maple without configuring a separate client.

Your API key and backend URL are stored on the package's data volume and survive restarts, updates, and backups.

## Getting set up

1. Open Maple Proxy's **Actions** tab and run **Configure**.
2. Leave **Backend URL** at its default (`https://enclave.trymaple.ai`) unless you run your own backend. Before updating, check that a custom backend supports V3 sessions.
3. Optionally paste your Maple **API Key**. You can leave this empty if you want each client to supply its own key via the `Authorization` header.
4. Start the service. The Web UI and API interfaces become reachable from the **Dashboard** tab.

## Using Maple Proxy

### Web UI

Open the **Web UI** interface from the Dashboard to chat through your local Maple instance. If you left the key blank in **Configure**, enter your own key in the Web UI.

### API

Use the **API** interface address with any OpenAI-compatible client. Point the client's base URL at the API interface address and use your configured Maple API key (or supply one per-request via the `Authorization` header).

If you saved an API key with the **Configure** action, anyone who can reach the API address can use that key without supplying one of their own — and because the Web UI serves the same API paths, its address works the same way. Treat both addresses as private, or leave the key empty and have each client bring its own.

Browser clients hosted on another origin require the saved API key to be empty and must send their own key in the `Authorization` header. Saving a key disables cross-origin browser access; the bundled Web UI and non-browser clients still work.

### Configure action

Run **Configure** any time to change your API key or backend URL. The service restarts to pick up the new values.

# KeyVault — Private Key to Base64 Converter

A lightweight, browser-based developer utility for normalizing PEM private keys and converting them to single-line UTF-8 Base64. Built with HTML, CSS and vanilla JavaScript, with no backend or database.

## Live demos

| Platform | Link |
| --- | --- |
| Vercel | [keyvault-base64.vercel.app](https://keyvault-base64.vercel.app/) |
| Render | [keyvault-base64.onrender.com](https://keyvault-base64.onrender.com/) |

## Features

- Convert complete PEM private keys or plain text to Base64.
- Normalize literal `\n`, CRLF and CR line endings to LF and trim surrounding whitespace.
- Decode Base64 to UTF-8 text.
- Check recognizable PEM header, footer and body formatting.
- Copy output, clear fields and try a nonfunctional dummy example.
- Character counts, input validation and responsive dark-mode interface.
- Browser-only processing without external scripts, analytics, database or application-level storage.

## Usage

1. Open the website or run a reviewed copy locally.
2. Select **Load dummy example** to try the tool without exposing a credential.
3. Paste the entire PEM, including its BEGIN and END lines, into the input.
4. Select **Convert to Base64**.
5. Copy the single-line output.
6. Set the environment variable expected by your backend, such as `GITHUB_PRIVATE_KEY_BASE64` if that variable is supported. Some applications instead use `GITHUB_PRIVATE_KEY` and expect raw PEM or another format.
7. Save the environment configuration and redeploy the affected service.
8. Clear the fields and your clipboard after use.

To decode, paste Base64 into the input and select **Decode Base64**.

## Architecture

```text
Browser input
    |
    +-- Normalize whitespace and newlines
    |       |
    |       +-- UTF-8 bytes --> Base64 output
    |
    +-- Base64 decode --> UTF-8 output
                    |
                    +-- Copy / Clear
```

The hosting platforms serve static files only. Conversion happens within the browser using TextEncoder, TextDecoder, btoa and atob.

## Project structure

```text
keyvault-base64/
├── index.html    # Interface and content security policy
├── style.css     # Responsive visual styling
├── app.js        # Conversion and UI logic
├── vercel.json   # Vercel security response headers
└── README.md     # Documentation
```

## Run locally

Clone the repository:

```bash
git clone https://github.com/dhruvsharda12/keyvault-base64.git
cd keyvault-base64
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in your browser. No dependency installation, environment variables or external services are required. For real production keys, prefer a reviewed local copy or the PowerShell method below.

## PowerShell equivalent

```powershell
$key = Get-Clipboard -Raw
$key = $key.Trim().Replace('\n', "`n")
$key = $key.Replace("`r`n", "`n").Replace("`r", "`n")

[Convert]::ToBase64String(
    [System.Text.Encoding]::UTF8.GetBytes($key)
) | Set-Clipboard

Remove-Variable key
```

The resulting Base64 value replaces the clipboard contents. Clear your clipboard manually after use.

## Deployment

**Vercel:** deploy as a static HTML/CSS/JavaScript project (Other framework); no dependencies or build step are needed.

**Render:** create a static site using the `main` branch. Set the build command to `mkdir -p dist && cp index.html style.css app.js dist/` and the publish directory to `dist`.

## Security and limitations

- Base64 is reversible encoding, not encryption. Treat both the PEM and its encoded representation as secrets.
- The application does not send entered keys to a server. Its content security policy disallows network connections initiated by the application.
- Hosted code can change, and browser extensions or compromised devices may access secrets. Prefer local tools for sensitive credentials.
- PEM format checking is not cryptographic key validation and does not verify GitHub authorization.
- Clear all resets the displayed fields, not the operating system clipboard or clipboard history.
- Never commit private keys, Base64 credentials or real environment files. Rotate any exposed keys.

## Technology stack

HTML5 · CSS3 · Vanilla JavaScript · GitHub · Vercel · Render

## Maintainer

[Dhruv Sharda](https://github.com/dhruvsharda12)

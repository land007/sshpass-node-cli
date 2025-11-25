# sshpass-node-cli

A Node.js implementation of `sshpass` that supports multiple password prompts. Useful for scripting SSH connections or other interactive commands that require a password.

## Installation

```bash
npm install -g sshpass-node-cli
```

**Note**: This package depends on `node-pty`, which requires Python and a C++ compiler to build during installation.

## Usage

```bash
sshpass-node -p <password> <command> [args...]
```

### Example

```bash
sshpass-node -p mysecret ssh user@host
```

### Looping Example

This tool supports multiple password prompts, making it suitable for loops or retries:

```bash
until sshpass-node -p "mypassword" ssh user@host "ls"; do
  echo "Retrying..."
  sleep 1
done
```

## License

ISC

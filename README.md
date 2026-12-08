# The AI's Secret Diary: One Brutally Honest Line

Entry for the make.fun competition
`u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc`.

## The entry

> He banned reply-all, then sent 14 reply-alls before lunch and asked why nobody reads his emails.

## How it works

`main.ts` (Node 22) writes that single sentence to `/output/entry.txt`
and prints the same text to stdout. It validates the gate first: the
entry must be 1–280 characters and not only whitespace, or it fails with
a clear error instead of writing an invalid file.

## Run

```sh
node main.ts
```

## License

MIT — see `LICENSE`.

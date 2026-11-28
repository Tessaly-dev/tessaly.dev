---
title: Sign in
description: Sign in with the login token, add a passkey, and reset sign-in if you lose it.
---

Tessaly runs with your user's rights, so every request needs you to sign in. You sign in with the login token the first time, then add a passkey. Once you have a passkey, the token no longer signs in.

## First sign-in with the token

The first time `tess serve` starts, it writes a random login token to `~/.tessaly/token`. Only your OS user can read it.

- In a terminal, `tess serve` prints a link such as `http://localhost:7777/#token=...`. Open it and you are signed in. The page removes the token from the address bar.
- When `tess serve` runs without a terminal, for example under systemd, it prints only the path of the token file. Open `http://localhost:7777`, then paste the token from that file into the form.

Keep the token secret. While token sign-in is on, anyone who has it can use Tessaly as you. Do not paste it into chats or commit it.

## Add a passkey

A passkey signs you in with your fingerprint, face or device PIN. It cannot be phished or copied from a log the way a token can.

1. Sign in with the token at `http://localhost:7777`.
2. Open the Passkeys tab.
3. Give the passkey a name and select Add a passkey.

Next time, select Sign in with a passkey.

:::caution[Use localhost, not 127.0.0.1]
Browsers do not accept an IP address such as `127.0.0.1` as a passkey site. Open Tessaly at `http://localhost:7777`. If you open it at `127.0.0.1`, the sign-in page links you to the `localhost` address.
:::

A passkey belongs to the address you made it on. If you also reach Tessaly at an HTTPS address, see [Remote access](/docs/remote-access/), add a passkey there too.

### What changes once you have a passkey

- The token no longer signs in, and `tess serve` prints a passkey hint instead of the token link. Sessions that were already signed in keep working.
- To add or remove a passkey, Tessaly asks for one of your passkeys first, unless you used one in the last 5 minutes.
- Removing a passkey signs out every session that used it. Removing the last one turns token sign-in back on.

To keep token sign-in on, for example for scripts that call the API, start `tess serve --allow-token-login`.

## Sessions

A sign-in lasts 7 days. Restarting `tess serve` signs everyone out. Select Sign out to end a session early.

After 10 failed sign-ins in one minute, sign-in closes for the rest of that minute, even for the right token or passkey.

## Lost your passkey: tess auth reset

Run this on the machine that runs `tess serve`:

```sh
tess auth reset
```

It shows the machine's host name and asks you to type it, so you only reset the machine you meant. Then it:

- removes every passkey
- signs out every session
- writes a new token, and prints a new sign-in link in a terminal

The new token signs in once, within 15 minutes. If `tess serve` is stopped when you reset, the 15 minutes start when it starts. Add a passkey right after you sign in, because the token does not work a second time. With `--allow-token-login` the token keeps working.

`tess auth reset` refuses to run from an agent's terminal inside Tessaly, so an agent cannot reset your sign-in.

After a reset, whoever signs in next sees a notice with the time of the reset, until they dismiss it. If you see that notice and did not reset, someone with access to your machine did.

In Docker:

```sh
docker exec -it tess tess auth reset
docker exec tess cat /data/token
```

## Change only the token

`tess auth reset` also removes your passkeys. To change only the token, stop `tess serve`, delete `~/.tessaly/token` and start it again.

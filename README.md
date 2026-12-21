# CrawlSpace Gender Fix

A Foundry VTT module for the CrawlSpace system.  It replaces the Pronouns box on crawler sheets with a Gender dropdown (Male, Female, Other).

It stores the choice in the same `system.details.gender` field the system already uses, so nothing else changes.  Turn it off and the sheet goes back to the plain text box with the value still there.

## Install

In Foundry's setup screen, go to **Add-on Modules**, click **Install Module**, and paste this into **Manifest URL** at the bottom:

```
https://github.com/BoomerET/crawlspace-gender-fix/releases/latest/download/module.json
```

Click **Install**, then turn it on in your CrawlSpace world under **Game Settings**, **Manage Modules**.

## Releasing a new version

Create a GitHub release with a tag like `v0.2.0`.  The release workflow sets that version in `module.json`, builds `module.zip`, and attaches both to the release, so the manifest URL above always points at the newest one.

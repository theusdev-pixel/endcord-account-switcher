# Multi-Client Account Switcher

**Unlock Discord's built-in mobile account switcher in compatible modded clients.**

An experimental plugin for Discord mobile clients that support the Vendetta/Revenge plugin API. It attempts to expose Discord's **Switch Accounts** and **Manage Accounts** interface without adding a separate login system.

> [!IMPORTANT]
> This is a **community-made, unofficial plugin**. Compatibility depends on the Discord build and client version. It cannot restore a feature that Discord has entirely removed.

## Compatibility

The following clients have been **reported working by the project tester**:

| Client | Status |
| --- | --- |
| **Endcord** | ✅ Reported working |
| **Shiggycord** | ✅ Reported working |
| **Bunny** | ✅ Reported working |
| **Revenge** | ✅ Reported working |
| **Cloudcord** | ✅ Reported working |

These are user-reported results, **not automated compatibility tests**. Other builds or updates may behave differently. The plugin was originally developed and tested around **Discord mobile 356.11**; ongoing support for newer versions is not guaranteed.

## Install

The plugin is hosted on GitHub Pages and is intended to be installed using the client's **Add Plugin (+)** option.

**Plugin URL:**

```text
https://theusdev-pixel.github.io/endcord-account-switcher/
```

1. Open your Discord mod client's **Plugins** settings.
2. Tap **+ / Add Plugin** (the label may vary).
3. Paste the URL above. Use the directory URL, **not** a GitHub `blob/` link or a URL ending in `manifest.json/`.
4. Install and enable the plugin.
5. Reopen the account/status menu. Look for **Switch Accounts** / **Manage Accounts**.

The published manifest can be inspected at:

`https://theusdev-pixel.github.io/endcord-account-switcher/manifest.json`

If installation fails, confirm the manifest is accessible, that your client supports external Vendetta-style plugins, and that your Discord build still includes the native multi-account UI.

## How it works

The plugin uses the shared **Vendetta-style** `metro` and `patcher` APIs to look up the Discord internal function `getCanUseMultiAccountMobile` and attempts to make it return `true`. Where present, it also enables `MultiAccountStore.canUseMultiAccountNotifications`.

- It **does not** implement a separate login or account storage system.
- It **does not** request or save passwords or authentication tokens.
- It **does not** make network requests itself.
- Disabling the plugin attempts to undo its patches and restore modified properties.

If Discord changes or removes the underlying functions, the switcher may stop appearing. Disable the plugin if it causes issues.

## Credits and original work

**Special thanks to [cocobo1 / C0C0B01](https://github.com/C0C0B01)** for the original account-switcher unlock approach in **Easy Experiments** for Valenced.

- **Original source:** [Valenced Easy Experiments — account-switcher.ts](https://github.com/Valenced/valenced-community-plugins/blob/main/plugins/easy-experiments/js/experiments/account-switcher.ts)
- **Upstream project:** [Valenced Community Plugins](https://github.com/Valenced/valenced-community-plugins)
- **Multi-client adaptation and repository:** [theusdev-pixel](https://github.com/theusdev-pixel)

This is an **independent adaptation**, not an official cocobo1, Valenced, Endcord, Bunny, Revenge, Shiggycord, or Cloudcord release.

## Safety

Community plugins can have elevated access inside Discord. **Review source code before installing**, and never give any plugin or third party your Discord authentication token.

## License

Distributed under the **GNU General Public License v3.0**, consistent with the upstream project. See [LICENSE](LICENSE) for the license text and the original source links above for attribution.

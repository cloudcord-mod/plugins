const { React } = bunny.metro.common;
let host;
function BotCord() {
  const state = host.useBotCordState();
  const [token, setToken] = host.useState("");
  const [adding, setAdding] = host.useState(false);
  const [error, setError] = host.useState(null);
  const [opened, setOpened] = host.useState(false);
  const accounts = state.accounts;
  const active = host.useMemo(() => accounts.find(a => a.id === state.activeAccountId) ?? accounts[0] ?? null, [accounts, state.activeAccountId]);
  if (opened && active) return /* @__PURE__ */React.createElement(host.BotClient, {
    accounts,
    activeId: active.id,
    onExit: () => setOpened(false)
  });
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    style: {
      flex: 1
    },
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      width: "100%",
      maxWidth: 960,
      alignSelf: "center",
      padding: 16,
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(host.Stack, {
    spacing: 16
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "heading-lg/bold",
    style: {
      textAlign: "center"
    }
  }, "BotCord"), /* @__PURE__ */React.createElement(host.View, null, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/normal",
    color: "text-muted"
  }, "Bot accounts use Discord's mobile components and stay only on this device.")), /* @__PURE__ */React.createElement(host.TableRowGroup, {
    title: "Bot Accounts"
  }, accounts.map(account => /* @__PURE__ */React.createElement(host.TableRow, {
    key: account.id,
    label: account.username,
    subLabel: state.activeAccountId === account.id ? "Active bot" : `Bot ID: ${account.id}`,
    icon: /* @__PURE__ */React.createElement(host.TableRow.Icon, {
      source: host.findAssetId("RobotIcon") || host.findAssetId("AppsIcon")
    }),
    onPress: async () => {
      await host.setActiveBotAccount(account.id);
      setOpened(true);
    },
    trailing: /* @__PURE__ */React.createElement(host.Button, {
      size: "sm",
      variant: "secondary",
      text: "Remove",
      onPress: () => host.removeBotAccount(account.id)
    })
  })), !state.loaded ? /* @__PURE__ */React.createElement(host.TableRow, {
    label: "Loading bot accounts"
  }) : null, state.loaded && accounts.length === 0 ? /* @__PURE__ */React.createElement(host.TableRow, {
    label: "No bot accounts added yet"
  }) : null), /* @__PURE__ */React.createElement(host.Panel, null, /* @__PURE__ */React.createElement(host.Section, {
    title: "Add a bot",
    description: "The bot token stays on this device."
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    size: "lg",
    value: token,
    placeholder: "Bot token",
    onChange: setToken,
    secureTextEntry: true,
    state: error ? "error" : void 0,
    errorMessage: error || void 0
  }), /* @__PURE__ */React.createElement(host.Button, {
    size: "md",
    variant: "primary",
    text: "Add Bot Account",
    loading: adding,
    disabled: adding || !token.trim(),
    onPress: async () => {
      setAdding(true);
      setError(null);
      try {
        await host.addBotAccount(token);
        setToken("");
      } catch (e) {
        setError(String(e));
      } finally {
        setAdding(false);
      }
    }
  }))), active ? /* @__PURE__ */React.createElement(host.Button, {
    size: "lg",
    variant: "primary",
    text: `Open as ${active.username}`,
    onPress: () => setOpened(true)
  }) : null));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling BotCord.');
    },
    SettingsComponent() { return host ? React.createElement(BotCord) : null; },
    stop() { host = undefined; }
});

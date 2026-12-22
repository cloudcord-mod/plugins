const { React } = bunny.metro.common;
let host;
function CommunitySync() {
  host.useProxy(host.VdPluginManager.plugins);
  const navigation = host.NavigationNative.useNavigation();
  const [busy, setBusy] = host.useState(false);
  const plugin = host.VdPluginManager.plugins[host.PLUGIN_URL];
  const SettingsComponent = plugin?.enabled ? host.VdPluginManager.getSettings(host.PLUGIN_URL) : null;
  async function enableStoreCloud() {
    if (busy) return;
    setBusy(true);
    try {
      if (!plugin) await host.VdPluginManager.installPlugin(host.PLUGIN_URL, true);else if (!plugin.enabled) await host.VdPluginManager.startPlugin(host.PLUGIN_URL);
      host.showToast("CloudSync is ready", host.findAssetId("Check"));
    } catch (error) {
      console.error("[CloudCord] CloudSync failed", error);
      host.showToast(error?.message ?? "CloudSync failed");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    style: {
      flex: 1
    },
    contentContainerStyle: {
      width: "100%",
      maxWidth: 960,
      alignSelf: "center",
      padding: 16,
      gap: 16
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "heading-lg/bold",
    style: {
      textAlign: "center"
    }
  }, "CloudSync"), /* @__PURE__ */React.createElement(host.Panel, null, /* @__PURE__ */React.createElement(host.Section, {
    title: "Sync and backups",
    description: "Manage synced settings and backups across your devices."
  }, /* @__PURE__ */React.createElement(host.Button, {
    label: SettingsComponent ? "Open sync settings" : busy ? "Enabling\u2026" : "Enable CloudSync",
    primary: true,
    disabled: busy,
    onPress: () => {
      if (SettingsComponent) navigation.push("PUPU_CUSTOM_PAGE", {
        title: "Sync settings",
        render: () => /* @__PURE__ */React.createElement(SettingsComponent, null)
      });else void enableStoreCloud();
    }
  }))));
}
function StoreCloud() {
  const [community, setCommunity] = host.useState(false);
  return /* @__PURE__ */React.createElement(host.View, {
    style: {
      flex: 1
    }
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 16
    }
  }, /* @__PURE__ */React.createElement(host.TableRowGroup, {
    title: "Providers"
  }, /* @__PURE__ */React.createElement(host.TableRow, {
    label: "NimBack",
    subLabel: "CloudCord \u2022 Mobile plugin backups",
    onPress: () => setCommunity(false),
    icon: /* @__PURE__ */React.createElement(host.Image, {
      style: {
        width: 28,
        height: 28
      },
      resizeMode: "contain",
      source: {
        uri: host.NIMBACK_ICON
      }
    }),
    trailing: community ? void 0 : /* @__PURE__ */React.createElement(host.TableRow.TrailingText, {
      text: "Selected"
    })
  }), /* @__PURE__ */React.createElement(host.TableRow, {
    label: "CloudSync",
    subLabel: "by nexpid",
    onPress: () => setCommunity(true),
    trailing: community ? /* @__PURE__ */React.createElement(host.TableRow.TrailingText, {
      text: "Selected"
    }) : void 0
  }))), community ? /* @__PURE__ */React.createElement(CommunitySync, null) : /* @__PURE__ */React.createElement(host.NimBack, null));
}
function SyncSettings() {
  return host.NimBack ? /* @__PURE__ */React.createElement(StoreCloud, null) : /* @__PURE__ */React.createElement(CommunitySync, null);
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling CloudSync.');
    },
    SettingsComponent() { return host ? React.createElement(SyncSettings) : null; },
    stop() { host = undefined; }
});

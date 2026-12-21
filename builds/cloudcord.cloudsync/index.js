const { React } = bunny.metro.common;
let host;
function StoreCloud() {
  host.useProxy(host.VdPluginManager.plugins);
  const [busy, setBusy] = host.useState(false);
  const [refresh, setRefresh] = host.useState(0);
  const plugin = host.VdPluginManager.plugins[host.PLUGIN_URL];
  const SettingsComponent = plugin?.enabled ? host.VdPluginManager.getSettings(host.PLUGIN_URL) : null;
  async function installOrStart() {
    if (busy) return;
    setBusy(true);
    try {
      if (!host.VdPluginManager.plugins[host.PLUGIN_URL]) {
        await host.VdPluginManager.installPlugin(host.PLUGIN_URL, true);
        host.showToast("StoreCloud installed", host.findAssetId("Check"));
      } else if (!host.VdPluginManager.plugins[host.PLUGIN_URL].enabled) {
        await host.VdPluginManager.startPlugin(host.PLUGIN_URL);
        host.showToast("StoreCloud started", host.findAssetId("Check"));
      } else {
        host.showToast("StoreCloud is already enabled", host.findAssetId("Check"));
      }
      setRefresh(x => x + 1);
    } catch (error) {
      console.error("[CloudCord] StoreCloud install/start failed", error);
      host.showToast(error?.message ?? "StoreCloud failed");
    } finally {
      setBusy(false);
    }
  }
  async function refetchPlugin() {
    if (busy) return;
    setBusy(true);
    try {
      if (host.VdPluginManager.plugins[host.PLUGIN_URL]?.enabled) {
        host.VdPluginManager.stopPlugin(host.PLUGIN_URL, false);
      }
      await host.VdPluginManager.fetchPlugin(host.PLUGIN_URL);
      await host.VdPluginManager.startPlugin(host.PLUGIN_URL);
      host.showToast("StoreCloud refreshed", host.findAssetId("Check"));
      setRefresh(x => x + 1);
    } catch (error) {
      console.error("[CloudCord] StoreCloud refresh failed", error);
      host.showToast(error?.message ?? "StoreCloud refresh failed");
    } finally {
      setBusy(false);
    }
  }
  async function removePlugin() {
    if (busy) return;
    setBusy(true);
    try {
      if (host.VdPluginManager.plugins[host.PLUGIN_URL]) {
        await host.VdPluginManager.removePlugin(host.PLUGIN_URL);
      }
      host.showToast("StoreCloud removed");
      setRefresh(x => x + 1);
    } catch (error) {
      console.error("[CloudCord] StoreCloud remove failed", error);
      host.showToast(error?.message ?? "StoreCloud remove failed");
    } finally {
      setBusy(false);
    }
  }
  if (SettingsComponent) {
    return /* @__PURE__ */React.createElement(host.ScaledPluginSettings, {
      key: `storecloud-settings-${refresh}`,
      component: SettingsComponent
    });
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
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(host.Stack, {
    spacing: 16
  }, /* @__PURE__ */React.createElement(host.TableRowGroup, {
    title: "Sync and backups"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      paddingHorizontal: 12,
      paddingBottom: 12
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium",
    color: "text-muted"
  }, "Connect StoreCloud to sync supported settings and manage cloud backups on this device.")), /* @__PURE__ */React.createElement(host.TableRow, {
    arrow: true,
    label: plugin ? "Start StoreCloud" : "Enable StoreCloud",
    subLabel: busy ? "Please wait..." : "Loads the StoreCloud sync engine",
    icon: /* @__PURE__ */React.createElement(host.TableRow.Icon, {
      source: {
        uri: host.STORECLOUD_ICON
      }
    }),
    onPress: installOrStart
  }), plugin && /* @__PURE__ */React.createElement(host.TableRow, {
    arrow: true,
    label: "Refresh StoreCloud",
    subLabel: "Refreshes the StoreCloud sync engine",
    icon: /* @__PURE__ */React.createElement(host.TableRow.Icon, {
      source: host.findAssetId("RetryIcon")
    }),
    onPress: refetchPlugin
  }), plugin && /* @__PURE__ */React.createElement(host.TableRow, {
    arrow: true,
    label: "Disable StoreCloud",
    subLabel: "Removes the StoreCloud sync engine",
    icon: /* @__PURE__ */React.createElement(host.TableRow.Icon, {
      source: host.findAssetId("TrashIcon") ?? host.findAssetId("CircleXIcon-primary")
    }),
    onPress: removePlugin
  })), /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 12
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium",
    color: "text-muted"
  }, "StoreCloud uses the existing mobile sync engine for OAuth, settings synchronization, backups, and files.")))));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling CloudSync.');
    },
    SettingsComponent() { return host ? React.createElement(StoreCloud) : null; },
    stop() { host = undefined; }
});

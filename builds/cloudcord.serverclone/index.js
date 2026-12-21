const { React } = bunny.metro.common;
let host;
function ExtrasCard({
  section,
  onReset,
  tool
}) {
  const [, force] = host.useReducer(x => x + 1, 0);
  const K = host.modules["@core/ui/settings/components/ProfileStudio"];
  const [friendId, setFriendId] = host.useState("");
  const [inputKey, setInputKey] = host.useState(0);
  const add = async () => {
    if (await host.addFakeFriendRequest(friendId)) {
      setFriendId("");
      setInputKey(key => key + 1);
    }
    force();
  };
  const state = host.extrasState();
  const link = state.giftCode ? "https://discord.gift/" + state.giftCode : "";
  const save = next => {
    host.setExtras(next);
    host.applyFakeNitro();
    force();
  };
  return /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 16,
      gap: 24
    }
  }, !tool || tool === "serverClone" ? /* @__PURE__ */React.createElement(ServerCloneSection, null) : null, tool !== "serverClone" ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Account tools"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    }
  }, !tool || tool === "leaveServers" ? /* @__PURE__ */React.createElement(host.Button, {
    text: "Leave all servers",
    variant: "destructive",
    size: "sm",
    onPress: host.confirmLeaveAllServers
  }) : null, !tool || tool === "reset" ? /* @__PURE__ */React.createElement(host.Button, {
    text: "Reset CloudCord",
    variant: "destructive",
    size: "sm",
    onPress: () => host.confirmResetCloudCordProfile(onReset)
  }) : null)) : null);
}
function ServerCloneSection() {
  const K = host.modules["@core/ui/settings/components/ProfileStudio"];
  const guilds = Object.values(host.findByStoreName("GuildStore")?.getGuilds?.() ?? {});
  const [guildId, setGuildId] = host.useState("");
  const [name, setName] = host.useState("");
  const [status, setStatus] = host.useState({
    running: false,
    text: ""
  });
  const signal = host.useRef({
    cancelled: false
  });
  const start = async () => {
    const source = guilds.find(guild => guild.id === guildId);
    if (!source) return host.showToast("Pick a server first.");
    signal.current = {
      cancelled: false
    };
    setStatus({
      running: true,
      text: "Starting"
    });
    try {
      const result = await host.cloneServer({
        rest: host.extrasHttp(),
        sourceGuildId: source.id,
        name: name.trim() || source.name + " (copy)",
        signal: signal.current,
        onProgress: (step, done, total) => setStatus({
          running: true,
          text: step + " (" + done + "/" + total + ")"
        })
      });
      setStatus({
        running: false,
        text: "Finished. The new server is in your server list.",
        skipped: result.skipped
      });
    } catch (error) {
      setStatus({
        running: false,
        text: "Stopped: " + (error?.body?.message || error?.message || "Cloning failed")
      });
    }
  };
  return /* @__PURE__ */React.createElement(K.Section, {
    title: "Clone a server",
    description: "Copies roles, channels, permissions, emojis, stickers and settings into a new server you own, using your account. It goes slowly to stay within Discord's limits. Messages and members are never copied. Only clone servers you have the right to copy."
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "Server"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: guilds.slice(0, 50).map(guild => ({
      value: guild.id,
      label: guild.name
    })),
    value: guildId,
    onChange: id => {
      setGuildId(id);
      setName("");
    }
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "New server name"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: name,
    placeholder: "Leave empty for \u201Cname (copy)\u201D",
    onChangeText: setName,
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    }
  }, status.running ? /* @__PURE__ */React.createElement(host.Button, {
    text: "Stop",
    variant: "secondary",
    size: "sm",
    onPress: () => {
      signal.current.cancelled = true;
    }
  }) : /* @__PURE__ */React.createElement(host.Button, {
    text: "Clone server",
    variant: "primary",
    size: "sm",
    onPress: () => void start()
  })), status.text ? /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium"
  }, status.text) : null, status.skipped?.length ? /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    color: "text-muted"
  }, "Couldn't copy: " + status.skipped.join(", ")) : null);
}
function ServerClone() {
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16,
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(ExtrasCard, {
    section: "tools",
    tool: "serverClone",
    onReset: () => host.refreshPreview()
  }));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling ServerClone.');
    },
    SettingsComponent() { return host ? React.createElement(ServerClone) : null; },
    stop() { host = undefined; }
});

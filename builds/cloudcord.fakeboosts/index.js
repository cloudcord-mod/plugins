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
  }, !tool || tool === "boosts" || tool === "server" || tool === "roles" ? /* @__PURE__ */React.createElement(BoostSection, {
    refresh: force,
    tool
  }) : null);
}
function BoostSection({
  refresh,
  tool
}) {
  const K = host.modules["@core/ui/settings/components/ProfileStudio"];
  const [times, setTimes] = host.useState(1);
  const [reached, setReached] = host.useState(0);
  const [chosenId, setChosenId] = host.useState(() => String(host.findByStoreName("SelectedGuildStore")?.getGuildId?.() ?? ""));
  const [roleQuery, setRoleQuery] = host.useState("");
  const guildId = /^\d{15,22}$/.test(chosenId.trim()) ? chosenId.trim() : null;
  const guild = guildId ? host.findByStoreName("GuildStore")?.getGuild?.(guildId) : null;
  const fake = host.boostFor(guildId) ?? {};
  const set = patch => {
    if (!guildId) return;
    const state = host.extrasState();
    host.setExtras({
      ...state,
      boosts: {
        ...state.boosts,
        [guildId]: {
          ...fake,
          ...patch
        }
      }
    });
    try {
      host.findByStoreName("GuildStore")?.emitChange?.();
      host.findByStoreName("GuildMemberStore")?.emitChange?.();
      host.findByStoreName("ChannelMemberStore")?.emitChange?.();
      host.findByStoreName("GuildRoleStore")?.emitChange?.();
    } catch {}
    refresh();
  };
  const roles = guild ? host.rolesOf(guild.id) : [];
  const chosenRoles = new Set(fake.roles ?? []);
  const query = roleQuery.trim().toLowerCase();
  const shownRoles = roles.filter(role => !role.managed && (!query || String(role.name).toLowerCase().includes(query))).slice(0, 40);
  const toggleRole = id => {
    const next = new Set(chosenRoles);
    if (next.has(id)) next.delete(id);else next.add(id);
    set({
      roles: [...next]
    });
  };
  return /* @__PURE__ */React.createElement(K.Section, {
    title: tool === "roles" ? "Fake Roles" : tool === "boosts" ? "Fake Boosts" : "Fake Server",
    description: guild ? "For " + guild.name + ". Only on this device." : guildId ? "You're not in a server with that ID." : "Enter a server ID, or open a server first."
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "Server ID",
    hint: "Long-press a server \u2192 Copy Server ID"
  }, /* @__PURE__ */React.createElement(K.Input, {
    value: chosenId,
    placeholder: "123456789012345678",
    keyboardType: "number-pad",
    onChangeText: text => setChosenId(text.replace(/\D/g, "")),
    placeholderTextColor: "#777"
  })), guild ? /* @__PURE__ */React.createElement(React.Fragment, null, !tool || tool === "boosts" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(K.Field, {
    label: "Boosts"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: [1, 2, 3, 5, 10].map(value => ({
      value,
      label: value + "x"
    })),
    value: times,
    onChange: value => setTimes(value)
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Message"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: [{
      value: 0,
      label: "Just boosted"
    }, {
      value: 1,
      label: "Level 1"
    }, {
      value: 2,
      label: "Level 2"
    }, {
      value: 3,
      label: "Level 3"
    }],
    value: reached,
    onChange: value => setReached(value)
  })), /* @__PURE__ */React.createElement(host.Button, {
    text: "Send fake boost message",
    variant: "primary",
    size: "sm",
    onPress: () => host.sendFakeBoostMessage(times, reached)
  }), /* @__PURE__ */React.createElement(K.Field, {
    label: "Server boosts",
    hint: (fake.boostCount != null ? "Level " + host.tierForBoosts(fake.boostCount) + " completed. " : "") + "2 boosts = level 1, 7 = level 2, 14 = level 3. Only on your screen. Empty for the real count"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: fake.boostCount == null ? "" : String(fake.boostCount),
    placeholder: "14",
    keyboardType: "number-pad",
    onChangeText: text => {
      const clean = text.replace(/\D/g, "").slice(0, 6);
      set({
        boostCount: clean ? Number(clean) : void 0
      });
    },
    placeholderTextColor: "#777"
  })), fake.boostCount == null && /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Show this server as Level 3",
    subLabel: "Perks look unlocked here. Real limits don't change",
    value: fake.level === true,
    onPress: () => set({
      level: !fake.level
    })
  })) : null, !tool || tool === "server" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Show as a Partner server",
    subLabel: "Partner badge next to the server name",
    value: fake.partner === true,
    onPress: () => set({
      partner: !fake.partner
    })
  }), /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Show as a Verified server",
    subLabel: "Verified check next to the server name",
    value: fake.verified === true,
    onPress: () => set({
      verified: !fake.verified
    })
  }), /* @__PURE__ */React.createElement(K.Field, {
    label: "Members",
    hint: "Leave empty for the real count"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: fake.members == null ? "" : String(fake.members),
    placeholder: "25000",
    keyboardType: "number-pad",
    onChangeText: text => {
      const clean = text.replace(/\D/g, "");
      set({
        members: clean ? Number(clean) : void 0
      });
    },
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Online",
    hint: "Leave empty for the real count"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: fake.online == null ? "" : String(fake.online),
    placeholder: "4000",
    keyboardType: "number-pad",
    onChangeText: text => {
      const clean = text.replace(/\D/g, "");
      set({
        online: clean ? Number(clean) : void 0
      });
    },
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Show me as the server owner",
    subLabel: "Crown next to your name. Owner actions still fail",
    value: fake.owner === true,
    onPress: () => set({
      owner: !fake.owner
    })
  }), /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Show me as a booster here",
    subLabel: "Boosting icon by your name in this server",
    value: fake.booster === true,
    onPress: () => set({
      booster: !fake.booster
    })
  })) : null, !tool || tool === "roles" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(K.Field, {
    label: "Fake roles" + (chosenRoles.size ? " (" + chosenRoles.size + ")" : ""),
    hint: "Name colour, role icon and member list group follow your highest role. Only on this device."
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    value: roleQuery,
    placeholder: "Search roles",
    autoCapitalize: "none",
    autoCorrect: false,
    onChangeText: setRoleQuery,
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    }
  }, shownRoles.map(role => {
    const on = chosenRoles.has(role.id);
    return /* @__PURE__ */React.createElement(host.Pressable, {
      key: role.id,
      onPress: () => toggleRole(role.id),
      style: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: on ? "#5865F2" : "transparent",
        backgroundColor: on ? "rgba(88,101,242,0.18)" : "rgba(128,128,128,0.16)"
      }
    }, /* @__PURE__ */React.createElement(host.View, {
      style: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: role.colorString || "#99AAB5"
      }
    }), /* @__PURE__ */React.createElement(host.Text, {
      variant: "text-sm/medium",
      color: "text-normal"
    }, role.name));
  }), !shownRoles.length ? /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium",
    color: "text-muted"
  }, "No roles found.") : null), chosenRoles.size ? /* @__PURE__ */React.createElement(host.Button, {
    text: "Remove all fake roles",
    variant: "secondary",
    size: "sm",
    onPress: () => set({
      roles: []
    })
  }) : null, /* @__PURE__ */React.createElement(host.VisualRolesEditor, {
    fake,
    roles,
    onChange: set
  })) : null) : null);
}
function FakeBoosts() {
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16,
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(ExtrasCard, {
    section: "previews",
    tool: "boosts",
    onReset: () => host.refreshPreview()
  }));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling FakeBoosts.');
    },
    SettingsComponent() { return host ? React.createElement(FakeBoosts) : null; },
    stop() { host = undefined; }
});

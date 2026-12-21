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
  }, !tool || tool === "messages" ? /* @__PURE__ */React.createElement(FakeMessagesSection, null) : null);
}
function FakeMessagesSection() {
  const K = host.modules["@core/ui/settings/components/ProfileStudio"];
  const channelId = host.findByStoreName("SelectedChannelStore")?.getChannelId?.();
  const channel = channelId ? host.findByStoreName("ChannelStore")?.getChannel?.(channelId) : null;
  const users = host.findByStoreName("UserStore");
  const existing = host.savedConversations().find(item => item.channelId === channelId);
  const [draft, setDraft] = host.useState(() => existing ? JSON.parse(JSON.stringify(existing)) : channelId ? {
    id: host.newKey(),
    name: "Fake conversation",
    channelId,
    people: [],
    lines: []
  } : null);
  const [personInput, setPersonInput] = host.useState("");
  const [showOptions, setShowOptions] = host.useState(false);
  const [inputKey, setInputKey] = host.useState(0);
  if (!draft) return /* @__PURE__ */React.createElement(K.Section, {
    title: "Fake conversation",
    description: "Open a chat first, then come back here."
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium",
    color: "text-muted"
  }, "No chat is open."));
  const name = person => {
    const user = person.userId ? users?.getUser?.(person.userId) : null;
    return person.name || user?.globalName || user?.username || person.userId || "Person";
  };
  const update = patch => setDraft(previous => previous && {
    ...previous,
    ...patch
  });
  const addPerson = person => {
    if (draft.people.length >= host.MAX_FAKE_PEOPLE) return host.showToast("Up to " + host.MAX_FAKE_PEOPLE + " people.");
    if (person.userId && draft.people.some(item => item.userId === person.userId)) return;
    update({
      people: [...draft.people, {
        key: host.newKey(),
        ...person
      }]
    });
    setPersonInput("");
    setInputKey(key => key + 1);
  };
  const addFromInput = () => {
    const id = host.parseUserId(personInput);
    if (id) return addPerson({
      userId: id
    });
    if (personInput.trim()) return addPerson({
      name: personInput.trim().slice(0, 32)
    });
  };
  const friendIds = (host.findByStoreName("RelationshipStore")?.getFriendIDs?.() ?? []).slice(0, 12);
  const me = users?.getCurrentUser?.();
  const show = () => {
    const clean = host.normalizeConversation({
      ...draft,
      savedAt: Date.now()
    });
    if (!clean?.lines.length) return host.showToast("Add at least one message.");
    host.fakeMessages?.hide(clean.id);
    host.saveConversations([...host.savedConversations().filter(item => item.id !== clean.id), clean]);
    host.fakeMessages?.show(clean.channelId);
    host.showToast(clean.dm ? "Added to your DMs, only on your device." : "Shown in this chat, only on your device.");
  };
  const setWhere = value => {
    if (value === "chat") return update({
      dm: void 0,
      channelId: channelId || draft.channelId
    });
    const person = draft.people.find(item => item.key === value);
    if (!person) return;
    const real = person.userId ? host.findByStoreName("ChannelStore")?.getDMFromUserId?.(person.userId) : void 0;
    update({
      dm: {
        person: person.key,
        local: !real
      },
      channelId: real || host.newLocalChannelId()
    });
  };
  return /* @__PURE__ */React.createElement(K.Section, {
    title: "Fake Messages",
    description: "Messages stay on this device. Nothing is sent."
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium",
    color: "text-muted"
  }, channel?.name ? "#" + channel.name : "Current chat"), /* @__PURE__ */React.createElement(K.Button, {
    label: showOptions ? "Hide options" : "More options",
    onPress: () => setShowOptions(value => !value)
  }), showOptions ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(K.Field, {
    label: "Show it in"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: [{
      value: "chat",
      label: "This chat"
    }, ...draft.people.filter(person => person.userId !== me?.id).map(person => ({
      value: person.key,
      label: "DM with " + name(person)
    }))],
    value: draft.dm?.person ?? "chat",
    onChange: setWhere
  })), draft.dm ? /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    color: "text-muted"
  }, draft.dm.local ? "Adds a DM to your DM list that only exists on this device. What you type there stays on this device too." : "Uses your real DM with them; the fake messages only show for you.") : null) : null, /* @__PURE__ */React.createElement(K.Field, {
    label: "People (" + draft.people.length + "/" + host.MAX_FAKE_PEOPLE + ")"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: draft.people.map(person => ({
      value: person.key,
      label: name(person) + " \xD7"
    })),
    value: "",
    onChange: key => update({
      people: draft.people.filter(item => item.key !== key),
      lines: draft.lines.filter(line => line.person !== key)
    })
  })), showOptions ? /* @__PURE__ */React.createElement(K.Field, {
    label: "Add a friend"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: [...(me ? [{
      value: me.id,
      label: "You"
    }] : []), ...friendIds.map(id => ({
      value: id,
      label: users?.getUser?.(id)?.globalName || users?.getUser?.(id)?.username || id
    }))],
    value: "",
    onChange: id => addPerson({
      userId: id
    })
  })) : null, /* @__PURE__ */React.createElement(K.Field, {
    label: "Person"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    key: inputKey,
    defaultValue: personInput,
    placeholder: "User ID or name",
    autoCapitalize: "none",
    autoCorrect: false,
    onChangeText: setPersonInput,
    onSubmitEditing: addFromInput,
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(host.Button, {
    text: "Add person",
    variant: "secondary",
    size: "sm",
    onPress: addFromInput
  }), draft.lines.map((line, index) => /* @__PURE__ */React.createElement(host.View, {
    key: line.key,
    style: {
      gap: 6
    }
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: draft.people.map(person => ({
      value: person.key,
      label: name(person)
    })),
    value: line.person,
    onChange: key => update({
      lines: draft.lines.map(item => item.key === line.key ? {
        ...item,
        person: key
      } : item)
    })
  }), /* @__PURE__ */React.createElement(K.Field, {
    label: "Message " + (index + 1)
  }, /* @__PURE__ */React.createElement(K.Input, {
    defaultValue: line.text,
    placeholder: "Write a message",
    multiline: true,
    onChangeText: text => update({
      lines: draft.lines.map(item => item.key === line.key ? {
        ...item,
        text
      } : item)
    })
  })), /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      gap: 8,
      alignItems: "center"
    }
  }, showOptions ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: String(line.minutesAgo),
    keyboardType: "number-pad",
    style: {
      width: 70
    },
    onChangeText: text => {
      line.minutesAgo = Math.max(0, Number(text.replace(/\D/g, "")) || 0);
    }
  }), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    color: "text-muted"
  }, "minutes ago")) : null, /* @__PURE__ */React.createElement(host.Button, {
    text: "Remove",
    variant: "secondary",
    size: "sm",
    onPress: () => update({
      lines: draft.lines.filter(item => item.key !== line.key)
    })
  })))), /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    }
  }, /* @__PURE__ */React.createElement(host.Button, {
    text: "Add message",
    variant: "secondary",
    size: "sm",
    onPress: () => {
      if (!draft.people.length) return host.showToast("Add a person first.");
      const last = draft.lines[draft.lines.length - 1];
      const next = draft.people[(draft.people.findIndex(person => person.key === last?.person) + 1) % draft.people.length];
      update({
        lines: [...draft.lines.map(line => ({
          ...line,
          minutesAgo: line.minutesAgo + 1
        })), {
          key: host.newKey(),
          person: next.key,
          text: "",
          minutesAgo: 0
        }]
      });
    }
  }), /* @__PURE__ */React.createElement(host.Button, {
    text: "Show messages",
    variant: "primary",
    size: "sm",
    onPress: show
  }), existing ? /* @__PURE__ */React.createElement(host.Button, {
    text: "Delete",
    variant: "destructive",
    size: "sm",
    onPress: () => {
      host.fakeMessages?.hide(draft.id);
      host.saveConversations(host.savedConversations().filter(item => item.id !== draft.id));
      setDraft({
        id: host.newKey(),
        name: "Fake conversation",
        channelId: draft.channelId,
        people: [],
        lines: []
      });
    }
  }) : null));
}
function FakeMessages() {
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16,
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(ExtrasCard, {
    section: "previews",
    tool: "messages",
    onReset: () => host.refreshPreview()
  }));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling FakeMessages.');
    },
    SettingsComponent() { return host ? React.createElement(FakeMessages) : null; },
    stop() { host = undefined; }
});

const { React } = bunny.metro.common;
let host;
function ProfilePalette() {
  const [a, setA] = host.useState("#263B73");
  const [b, setB] = host.useState("#9382FF");
  const valid = [a, b].every(c => /^#[a-f0-9]{6}$/i.test(c));
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16
    }
  }, /* @__PURE__ */React.createElement(host.Stack, {
    spacing: 12
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    accessibilityLabel: "Primary color",
    value: a,
    onChange: setA
  }), /* @__PURE__ */React.createElement(host.TextInput, {
    accessibilityLabel: "Accent color",
    value: b,
    onChange: setB
  }), valid ? /* @__PURE__ */React.createElement(host.View, {
    style: {
      borderRadius: 16,
      overflow: "hidden"
    }
  }, Array.from({
    length: 32
  }, (_, i) => {
    const mix = [1, 3, 5].map(pos => Math.round((parseInt(a.slice(pos, pos + 2), 16) * (31 - i) + parseInt(b.slice(pos, pos + 2), 16) * i) / 31));
    return /* @__PURE__ */React.createElement(host.View, {
      key: i,
      style: {
        height: 5,
        backgroundColor: "rgb(" + mix.join(",") + ")"
      }
    });
  })) : /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-md/normal"
  }, "Enter both colors as #RRGGBB."), /* @__PURE__ */React.createElement(host.Button, {
    text: "Swap colors",
    variant: "secondary",
    onPress: () => {
      setA(b);
      setB(a);
    }
  }), /* @__PURE__ */React.createElement(host.Button, {
    text: "Copy colors",
    disabled: !valid,
    onPress: async () => {
      await host.clipboard.setString(a + " " + b);
      host.showToast("Colors copied");
    }
  })));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling ProfilePalette.');
    },
    SettingsComponent() { return host ? React.createElement(ProfilePalette) : null; },
    stop() { host = undefined; }
});

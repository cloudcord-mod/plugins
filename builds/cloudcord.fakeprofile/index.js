const { React } = bunny.metro.common;
let host;
function ProfileSwatches({
  label,
  value,
  onSelect,
  onOpen
}) {
  const colors = [["Sky", "#91CCFF"], ["Ocean", "#2870CC"], ["Mint", "#60D9C2"], ["Green", "#32A574"], ["Gold", "#FFCF65"], ["Peach", "#FF9268"], ["Rose", "#F05A87"], ["Snow", "#FFFFFF"], ["Slate", "#50657A"], ["Midnight", "#101C31"]];
  return /* @__PURE__ */React.createElement(host.View, {
    style: {
      gap: 8
    }
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8
    }
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      width: 28,
      height: 28,
      borderRadius: 9,
      backgroundColor: value || "transparent",
      borderWidth: 1,
      borderColor: "#879FB9"
    }
  }), /* @__PURE__ */React.createElement(host.View, {
    style: {
      flex: 1
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-md/semibold"
  }, label)), /* @__PURE__ */React.createElement(host.Pressable, {
    accessibilityRole: "button",
    accessibilityLabel: "Custom color for " + label,
    onPress: onOpen,
    style: {
      padding: 12,
      borderRadius: 14,
      backgroundColor: "#B9DEFF"
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/semibold",
    style: {
      color: "#102A45"
    }
  }, "Custom color"))), /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 6
    }
  }, colors.map(([name, color]) => {
    const selected = (value || "").toUpperCase() === color;
    return /* @__PURE__ */React.createElement(host.Pressable, {
      key: color,
      accessibilityRole: "radio",
      accessibilityLabel: label + ", " + name,
      accessibilityState: {
        checked: selected
      },
      onPress: () => onSelect(color),
      style: {
        width: 44,
        height: 44,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 22,
        borderWidth: selected ? 2 : 0,
        borderColor: "#68B5FF"
      }
    }, /* @__PURE__ */React.createElement(host.View, {
      style: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: color,
        borderWidth: 1,
        borderColor: "#8192A6",
        alignItems: "center",
        justifyContent: "center"
      }
    }, selected && /* @__PURE__ */React.createElement(host.Text, {
      variant: "text-md/semibold",
      style: {
        color: ["Ocean", "Midnight", "Slate"].includes(name) ? "white" : "#102032"
      }
    }, "\u2713")));
  })));
}
function FakeProfile({
  initialTab = "profile"
} = {}) {
  const editorOwner = host.useRef(host.currentUserId);
  const [activeTab, setActiveTab] = host.useState(() => {
    if (initialTab === "dates" || initialTab === "custom") return "badges";
    if (initialTab === "others") return "social";
    if (initialTab === "status") return "activity";
    return initialTab;
  });
  const sections = [["profile", "Name & colors"], ["pictures", "Pictures & bio"], ["cosmetics", "Decorations & effects"], ["activity", "Status & activity"], ["badges", "Badges & dates"], ["social", "Connections"], ["saved", "Saved looks & templates"], ["sync", "Profile sync"]];
  const section = sections.find(([id]) => id === activeTab) || sections[0];
  const {
    Animated,
    AccessibilityInfo
  } = host.modules["react-native"];
  const [transition] = host.useState(() => new Animated.Value(1));
  const reduced = host.useRef(true);
  host.useEffect(() => {
    let active = true;
    const change = value => {
      if (active) reduced.current = value;
    };
    AccessibilityInfo.isReduceMotionEnabled().then(change).catch(() => {});
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", change);
    return () => {
      active = false;
      sub?.remove();
      transition.stopAnimation();
    };
  }, []);
  const animate = () => {
    if (reduced.current) return;
    transition.stopAnimation();
    transition.setValue(0);
    Animated.timing(transition, {
      toValue: 1,
      duration: 185,
      useNativeDriver: true
    }).start();
  };
  const labels = ["Profile", "Avatar", "Effects", "Status", "Badges", "Connections", "Saved", "Sync"];
  const [expanded, setExpanded] = host.useState({
    [initialTab]: true,
    social: initialTab !== "others",
    saved: true
  });
  const flip = key => setExpanded(old => ({
    ...old,
    [key]: !old[key]
  }));
  const [gallery, setGallery] = host.useState(0);
  const [archivedOnly, setArchivedOnly] = host.useState(false);
  const [archiveAssets] = host.useState(() => new Set((Array.isArray(host.bundledDecorationCatalog) ? host.bundledDecorationCatalog : []).map(item => host.decorationAsset(String(item.url || ""))).filter(Boolean)));
  const [detailBadge, setDetailBadge] = host.useState("");
  const lightPanel = host.safeStore("ThemeStore")?.theme === "light";
  const ink = lightPanel ? "#172843" : "#F0F5FF";
  const mutedInk = lightPanel ? "#384E6F" : "#BBCBE2";
  const [contact, setContact] = host.useState({
    email: "",
    phone: ""
  });
  const [showDetails, setShowDetails] = host.useState(false);
  host.useProxy(host.settings);
  const [, redraw] = host.useReducer(value => value + 1, 0);
  const navigation = host.NavigationNative.useNavigation();
  host.useEffect(() => {
    host.fakeProfileEditorOpen = true;
    host.profileSyncListeners.add(redraw);
    let active = true;
    void host.initializeFakeProfile().then(() => {
      if (active) {
        if (editorOwner.current == null) editorOwner.current = host.currentUserId;
        redraw();
      }
    });
    return () => {
      active = false;
      host.fakeProfileEditorOpen = false;
      host.profileSyncListeners.delete(redraw);
    };
  }, []);
  const update = (key, value, refresh = false) => {
    host.rootSettings.fakeProfile = {
      ...host.preview,
      selectedBadges: {
        ...(host.preview.selectedBadges || {})
      },
      [key]: value,
      syncRevision: Date.now()
    };
    host.preview = host.rootSettings.fakeProfile;
    host.queueSharedPublish();
    host.clearCache();
    if (refresh) {
      host.refreshPreview();
      if (host.currentUserId && /badge|nitro|boost|^enabled$/i.test(key)) host.reapplyBadgeDirectory(host.currentUserId);
    }
    host.suppressOwnPullUntil = Date.now() + 15e3;
    if (key === "nitroEnabled" || key === "enabled") {
      try {
        host.applyFakeNitro();
      } catch {}
    }
    redraw();
  };
  const choose = async (key, source) => {
    try {
      if (await (source === "photo" ? host.pickPhoto(key) : host.pickFile(key))) redraw();
    } catch (error) {
      host.diagnostics.last = error?.message || "Could not open the picker.";
      redraw();
      host.Alert.alert("FakeProfile", host.diagnostics.last);
    }
  };
  const clearMedia = field => {
    try {
      host.markMediaCleared(field);
      host.rootSettings.fakeProfile = {
        ...host.preview,
        [field]: null,
        selectedBadges: {
          ...(host.preview.selectedBadges || {})
        }
      };
      host.preview = host.rootSettings.fakeProfile;
      host.clearCache();
      host.suppressOwnPullUntil = Date.now() + 15e3;
      host.diagnostics.last = field === "bannerMedia" ? "Banner cleared" : "Profile picture cleared";
      host.refreshPreview();
      redraw();
    } catch (error) {
      host.diagnostics.last = error?.message || "Could not clear the image";
      redraw();
    }
  };
  const chooseDuration = (field, title, values) => {
    const key = field === "nitroMonths" ? "FakeProfileNitroDuration" : "FakeProfileBoostDuration";
    try {
      host.simpleSheets.showSimpleActionSheet({
        key,
        header: {
          title,
          onClose: () => host.simpleSheets.hideActionSheet?.(key)
        },
        options: values.map(months => ({
          label: field === "boostMonths" ? host.boosterLabel(months) : host.durationLabel(months),
          onPress: () => {
            if (field === "nitroMonths") update("nitroEnabled", true, true);
            update(field, months, true);
            host.diagnostics.last = `${title}: ${host.durationLabel(months)}`;
            host.simpleSheets.hideActionSheet?.(key);
          }
        }))
      });
    } catch (error) {
      host.diagnostics.last = error?.message || `Could not open ${title.toLowerCase()}`;
      redraw();
    }
  };
  const chooseNameStyle = field => {
    const options = host.nativeNameStyleOptions(field);
    if (!options.length) {
      host.diagnostics.last = "Discord's username styles aren't available in this version";
      redraw();
      return;
    }
    navigation.push("PUPU_CUSTOM_PAGE", {
      title: field === "fontId" ? "Username Font" : "Username Effect",
      render: () => /* @__PURE__ */React.createElement(host.NameStylePicker, {
        field,
        onSelect: style => update("displayNameStyles", style, true)
      })
    });
  };
  const chooseExperimentalBadge = group => {
    const key = `FakeProfileBadge_${group.id}`;
    const selectTier = id => {
      const selected = {
        ...host.preview.selectedBadges
      };
      for (const tier of group.tiers) delete selected[tier.id];
      if (id) selected[id] = true;
      update("selectedBadges", selected, true);
      host.simpleSheets.hideActionSheet?.(key);
    };
    try {
      host.simpleSheets.showSimpleActionSheet({
        key,
        header: {
          title: group.label,
          onClose: () => host.simpleSheets.hideActionSheet?.(key)
        },
        options: [{
          label: "None",
          onPress: () => selectTier("")
        }, ...group.tiers.map(tier => ({
          label: `${tier.name} \xB7 ${tier.milestone}`,
          onPress: () => selectTier(tier.id)
        }))]
      });
    } catch (error) {
      host.Alert.alert("Couldn't open badges", error?.message || "Try opening the editor again.");
    }
  };
  const chooseGiftBadge = () => {
    const key = "FakeProfileGiftBadge";
    try {
      host.simpleSheets.showSimpleActionSheet({
        key,
        header: {
          title: "Choose gifting badge",
          onClose: () => host.simpleSheets.hideActionSheet?.(key)
        },
        options: [{
          label: "None",
          onPress: () => {
            update("giftLevel", -1, true);
            host.simpleSheets.hideActionSheet?.(key);
          }
        }, ...host.GIFT_LEVELS.map((gift, index) => ({
          label: gift.name,
          onPress: () => {
            update("giftLevel", index, true);
            host.simpleSheets.hideActionSheet?.(key);
          }
        }))]
      });
    } catch (error) {
      host.diagnostics.last = error?.message || "Could not open gifting badges";
      redraw();
    }
  };
  const MediaEditor = ({
    label,
    field,
    banner = false
  }) => {
    const value = host.preview[field];
    return /* @__PURE__ */React.createElement(host.View, {
      style: {
        width: "100%",
        gap: 9,
        marginBottom: 16
      }
    }, /* @__PURE__ */React.createElement(host.Text, {
      variant: "heading-sm/semibold",
      style: {
        color: ink
      }
    }, label), /* @__PURE__ */React.createElement(host.Text, {
      variant: "text-xs/medium",
      style: {
        color: mutedInk
      }
    }, "Choose an image up to 5 MB. For animated GIFs, select the original file."), /* @__PURE__ */React.createElement(host.View, {
      style: {
        width: "100%",
        gap: 8
      }
    }, /* @__PURE__ */React.createElement(host.ActionButton, {
      label: "Choose photo",
      onPress: () => void choose(field, "photo")
    }), /* @__PURE__ */React.createElement(host.ActionButton, {
      label: "Choose file or GIF",
      muted: true,
      onPress: () => void choose(field, "file")
    }), /* @__PURE__ */React.createElement(host.ActionButton, {
      label: "Upload on website",
      muted: true,
      onPress: () => {
        void host.modules["react-native"].Linking.openURL("https://getcloudcord.com/upload").catch(() => host.Alert.alert("Couldn't open uploads", "Open getcloudcord.com/upload in your browser."));
      }
    }), /* @__PURE__ */React.createElement(host.ActionButton, {
      label: "Refresh from website",
      muted: true,
      onPress: () => void (async () => {
        try {
          host.suppressOwnPullUntil = 0;
          host.pullOwnSharedProfile.lastAttempt = 0;
          await host.pullOwnSharedProfile(true);
          host.clearCache();
          host.refreshPreview();
          redraw();
        } catch (error) {
          host.Alert.alert("Couldn't refresh", error?.message || "Try again later.");
        }
      })()
    })), value?.uri && /* @__PURE__ */React.createElement(host.View, {
      style: {
        width: "100%",
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#1e1f22"
      }
    }, /* @__PURE__ */React.createElement(host.View, {
      style: banner ? {
        width: "100%",
        aspectRatio: 2.5,
        overflow: "hidden"
      } : {
        width: 104,
        height: 104,
        borderRadius: 52,
        overflow: "hidden",
        alignSelf: "center",
        marginVertical: 12
      }
    }, /* @__PURE__ */React.createElement(host.Image, {
      source: {
        uri: value.uri
      },
      resizeMode: "cover",
      style: {
        width: "100%",
        height: "100%"
      }
    })), /* @__PURE__ */React.createElement(host.View, {
      style: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        gap: 8
      }
    }, /* @__PURE__ */React.createElement(host.Text, {
      variant: "text-xs/medium",
      color: "text-muted",
      numberOfLines: 1,
      style: {
        flex: 1
      }
    }, value.name), /* @__PURE__ */React.createElement(K.Button, {
      label: "Clear",
      onPress: () => clearMedia(field)
    }))));
  };
  const openPreview = async () => {
    const viewerId = host.currentUserId;
    const userId = viewerId || host.realCurrentUser?.id;
    if (!host.isProfileViewUserId(userId)) {
      host.showToast("Your Discord account is still loading.");
      return;
    }
    try {
      const open = host.nativeProfileOpener();
      if (!open) throw new Error("Discord's profile sheet is unavailable.");
      host.refreshPreview();
      await open({
        userId
      });
    } catch {
      if (host.currentUserId !== viewerId) return;
      setShowPreview(true);
      host.showToast("Discord's profile sheet is unavailable. Showing the live preview.");
    }
  };
  const K = host.modules["@core/ui/settings/components/ProfileStudio"];
  const [showPreview, setShowPreview] = host.useState(false);
  const [copyId, setCopyId] = host.useState("");
  const [copying, setCopying] = host.useState(false);
  const [catalog, setCatalog] = host.useState(host.collectiblesCatalog);
  const [catalogStatus, setCatalogStatus] = host.useState({
    loading: !host.collectiblesCatalog
  });
  const catalogMounted = host.useRef(false);
  const catalogRevision = host.useRef(0);
  host.useEffect(() => {
    catalogMounted.current = true;
    return () => {
      catalogMounted.current = false;
      catalogRevision.current++;
    };
  }, []);
  const loadCatalog = (force = false) => {
    if (!catalogMounted.current) return;
    const revision = ++catalogRevision.current;
    setCatalogStatus({
      loading: true
    });
    host.loadCollectiblesCatalog(force).then(result => {
      if (catalogMounted.current && catalogRevision.current === revision) {
        setCatalog(result);
        setCatalogStatus({});
      }
    }, problem => {
      if (catalogMounted.current && catalogRevision.current === revision) setCatalogStatus({
        error: problem?.message || "Couldn't load Discord's catalog."
      });
    });
  };
  const [decorations, setDecorations] = host.useState([]);
  const [decorationsLoading, setDecorationsLoading] = host.useState(true);
  host.useEffect(() => {
    if (activeTab !== "cosmetics") return;
    if (!catalog) loadCatalog();
    if (decorations.length) return;
    let active = true;
    void host.findDecorationCatalog().then(result => {
      if (active) {
        setDecorations(result);
        setDecorationsLoading(false);
      }
    }, () => {
      if (active) setDecorationsLoading(false);
    });
    return () => {
      active = false;
    };
  }, [activeTab]);
  if (editorOwner.current !== host.currentUserId) return /* @__PURE__ */React.createElement(host.Text, {
    style: {
      padding: 24
    }
  }, "Your Discord account changed. Go back and reopen the profile editor before making changes.");
  const appearance = host.studioPreviewAppearance(host.preview, host.realCurrentUser);
  const syncLabel = host.profileSyncLabel();
  const canSync = Boolean(host.currentUserId && host.preview.enabled && !Reflect.get(host.rootSettings, "fakeProfilePreviewBackup") && syncLabel !== "Syncing\u2026" && syncLabel !== "Retry scheduled");
  return /* @__PURE__ */React.createElement(host.View, {
    style: {
      flex: 1
    }
  }, /* @__PURE__ */React.createElement(K.CloudSky, null), /* @__PURE__ */React.createElement(host.ScrollView, {
    style: {
      flex: 1,
      width: "100%"
    },
    contentContainerStyle: {
      width: "100%",
      maxWidth: 960,
      alignSelf: "center",
      paddingHorizontal: 12,
      paddingTop: 12,
      paddingBottom: 40
    },
    keyboardShouldPersistTaps: "handled"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      width: "100%",
      gap: 12
    }
  }, !showPreview && /* @__PURE__ */React.createElement(K.StudioHero, {
    ...appearance,
    styledName: host.preview.displayNameStyles ? /* @__PURE__ */React.createElement(host.NameStylePreview, {
      compact: true
    }) : void 0,
    accent: appearance.bannerColor,
    enabled: host.preview.enabled,
    onToggle: () => update("enabled", !host.preview.enabled, true),
    syncLabel,
    onPreview: openPreview,
    quickLook: showPreview,
    onQuickLook: () => setShowPreview(true)
  }), showPreview ? /* @__PURE__ */React.createElement(host.View, {
    style: {
      gap: 10
    }
  }, /* @__PURE__ */React.createElement(host.ActionButton, {
    muted: true,
    label: "Back to editing",
    onPress: () => setShowPreview(false)
  }), /* @__PURE__ */React.createElement(K.PreviewCard, {
    ...appearance,
    styledName: host.preview.displayNameStyles ? /* @__PURE__ */React.createElement(host.NameStylePreview, {
      compact: true
    }) : void 0,
    customStatus: host.preview.customStatus ? `${host.preview.customStatus.emoji || ""} ${host.preview.customStatus.text || ""}`.trim() : void 0,
    activity: host.preview.customActivity ? {
      verb: host.ACTIVITY_TYPES.find(type => type.value === host.preview.customActivity?.type)?.label || "",
      name: host.preview.customActivity.name,
      details: host.preview.customActivity.details
    } : null,
    badges: host.studioBadgeIcons(host.preview),
    officialBadgeIcon: host.CLOUDCORD_BADGE_ICON,
    frame: host.preview.profileFrame ? catalog?.frames.find(item => item.skuId === host.preview.profileFrame?.skuId)?.label || "Selected" : void 0,
    effect: host.preview.profileEffect ? catalog?.effects.find(item => item.skuId === host.preview.profileEffect?.skuId)?.title || "Selected" : void 0
  })) : null, /* @__PURE__ */React.createElement(host.View, {
    style: {
      backgroundColor: "#101F34",
      borderRadius: 18,
      padding: 6,
      gap: 5
    }
  }, [0, 4].map(offset => /* @__PURE__ */React.createElement(host.View, {
    key: offset,
    style: {
      flexDirection: "row",
      gap: 5
    }
  }, sections.slice(offset, offset + 4).map(([id, label], i) => {
    const selected = section[0] === id;
    return /* @__PURE__ */React.createElement(host.Pressable, {
      key: id,
      accessibilityRole: "tab",
      accessibilityLabel: label,
      accessibilityState: {
        selected
      },
      onPress: () => {
        if (!selected) {
          setActiveTab(id);
          animate();
        }
      },
      style: ({
        pressed
      }) => ({
        flex: 1,
        minHeight: 44,
        paddingVertical: 8,
        paddingHorizontal: 2,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 12,
        backgroundColor: selected ? "#BBDFFF" : pressed ? "#315778" : "#1B314C",
        transform: [{
          scale: pressed && !reduced.current ? 0.96 : 1
        }]
      })
    }, /* @__PURE__ */React.createElement(host.Text, {
      variant: "text-sm/semibold",
      style: {
        textAlign: "center",
        color: selected ? "#102A45" : "#D9EBFF"
      }
    }, labels[i + offset]));
  })))), /* @__PURE__ */React.createElement(Animated.View, {
    style: {
      gap: 12,
      opacity: transition.interpolate({
        inputRange: [0, 1],
        outputRange: [0.45, 1]
      }),
      transform: [{
        translateY: transition.interpolate({
          inputRange: [0, 1],
          outputRange: [9, 0]
        })
      }]
    }
  }, section[0] === "profile" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 0,
      gap: 18
    }
  }, /* @__PURE__ */React.createElement(K.Section, {
    title: "Names"
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "Display name"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.displayName,
    placeholder: host.realCurrentUser?.globalName || "Display name",
    maxLength: 32,
    onChangeText: value => update("displayName", value),
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Username"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.username,
    placeholder: host.realCurrentUser?.username || "username",
    maxLength: 32,
    autoCapitalize: "none",
    autoCorrect: false,
    onChangeText: value => update("username", value),
    placeholderTextColor: "#777"
  }))), /* @__PURE__ */React.createElement(K.Section, {
    title: "Display Name Styles"
  }, /* @__PURE__ */React.createElement(host.NameStylePreview, null), /* @__PURE__ */React.createElement(host.View, {
    style: {
      gap: 12
    }
  }, /* @__PURE__ */React.createElement(K.PickRow, {
    label: "Font",
    value: host.nativeNameStyleOptions("fontId").find(option => option.value === (host.preview.displayNameStyles?.fontId ?? 11))?.label || "Default",
    onPress: () => chooseNameStyle("fontId")
  }), /* @__PURE__ */React.createElement(K.PickRow, {
    label: "Effect",
    value: host.nativeNameStyleOptions("effectId").find(option => option.value === (host.preview.displayNameStyles?.effectId ?? 0))?.label || "None",
    onPress: () => chooseNameStyle("effectId")
  }), Array.from({
    length: Math.max(1, Math.min(5, Number(host.findByProps("getEffectColorCount")?.getEffectColorCount?.(host.preview.displayNameStyles?.effectId ?? 1)) || 1))
  }, (_, index) => {
    const value = `#${(host.preview.displayNameStyles?.colors[index] ?? 16777215).toString(16).padStart(6, "0")}`;
    const apply = color => {
      const style = host.preview.displayNameStyles || {
        fontId: 11,
        effectId: 1,
        colors: [16777215]
      };
      const colors = [...style.colors];
      while (colors.length <= index) colors.push(colors[0] ?? 16777215);
      colors[index] = parseInt(color.replace("#", ""), 16);
      update("displayNameStyles", {
        ...style,
        colors
      }, true);
    };
    return /* @__PURE__ */React.createElement(ProfileSwatches, {
      key: `name-color-${index}`,
      label: index === 0 ? "Name Color" : `Gradient Color ${index + 1}`,
      value,
      onSelect: apply,
      onOpen: () => navigation.push("PUPU_CUSTOM_PAGE", {
        title: `Display Name Color ${index + 1}`,
        render: () => /* @__PURE__ */React.createElement(host.CustomColorPicker, {
          title: `Display Name Color ${index + 1}`,
          initialColor: value,
          onApply: color => {
            apply(color);
            navigation.goBack();
          }
        })
      })
    });
  })), host.preview.displayNameStyles ? /* @__PURE__ */React.createElement(host.ActionButton, {
    label: "Reset name style",
    muted: true,
    onPress: () => update("displayNameStyles", null, true)
  }) : null), /* @__PURE__ */React.createElement(K.Section, {
    title: "Profile colors",
    description: "The gradient behind your profile card."
  }, /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Custom profile colors",
    value: host.preview.profileColorsEnabled,
    onPress: () => update("profileColorsEnabled", !host.preview.profileColorsEnabled, true)
  }), host.preview.profileColorsEnabled ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(ProfileSwatches, {
    label: "Primary Color",
    value: host.preview.primaryColor,
    onSelect: value => update("primaryColor", value, true),
    onOpen: () => navigation.push("PUPU_CUSTOM_PAGE", {
      title: "Primary Color",
      render: () => /* @__PURE__ */React.createElement(host.CustomColorPicker, {
        title: "Primary profile color",
        initialColor: host.preview.primaryColor,
        onApply: color => {
          update("primaryColor", color, true);
          navigation.goBack();
        }
      })
    })
  }), /* @__PURE__ */React.createElement(ProfileSwatches, {
    label: "Accent Color",
    value: host.preview.accentColor,
    onSelect: value => update("accentColor", value, true),
    onOpen: () => navigation.push("PUPU_CUSTOM_PAGE", {
      title: "Accent Color",
      render: () => /* @__PURE__ */React.createElement(host.CustomColorPicker, {
        title: "Accent profile color",
        initialColor: host.preview.accentColor,
        onApply: color => {
          update("accentColor", color, true);
          navigation.goBack();
        }
      })
    })
  })) : null), /* @__PURE__ */React.createElement(K.Section, {
    title: "Server tag",
    description: "The small tag next to your name. Only changes what CloudCord users see."
  }, /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Custom server tag",
    value: host.preview.serverTag != null,
    onPress: () => update("serverTag", host.preview.serverTag ? null : {
      tag: "",
      guildId: "",
      badge: ""
    }, true)
  }), host.preview.serverTag ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(K.Field, {
    label: "Tag text",
    hint: "1\u20134 characters"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.serverTag?.tag || "",
    placeholder: "CC",
    maxLength: 4,
    onChangeText: value => update("serverTag", {
      ...(host.preview.serverTag || {
        guildId: "",
        badge: ""
      }),
      tag: value
    }, true),
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Server ID",
    error: host.preview.serverTag?.guildId && !/^\d{15,22}$/.test(host.preview.serverTag.guildId) ? "Server IDs are 15\u201322 digits." : void 0
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.serverTag?.guildId || "",
    placeholder: "123456789012345678",
    keyboardType: "number-pad",
    onChangeText: value => update("serverTag", {
      ...(host.preview.serverTag || {
        tag: "",
        badge: ""
      }),
      guildId: value.trim()
    }, true),
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(host.View, {
    style: {
      borderRadius: 16,
      overflow: "hidden"
    }
  }, /* @__PURE__ */React.createElement(K.PickRow, {
    label: "Tag Icon",
    subLabel: "Choose a Discord server-tag icon",
    onPress: () => navigation.push("PUPU_CUSTOM_PAGE", {
      title: "Server Tag Icon",
      render: () => /* @__PURE__ */React.createElement(host.ServerTagPicker, {
        onSelect: tag => {
          update("serverTag", {
            ...tag,
            tag: host.preview.serverTag?.tag || tag.tag
          }, true);
          navigation.goBack();
        }
      })
    })
  })), /* @__PURE__ */React.createElement(host.ActionButton, {
    label: "Copy my current tag",
    muted: true,
    onPress: () => {
      const user = host.safeStore("UserStore")?.getCurrentUser?.();
      const tag = user?.primaryGuild || user?.primary_guild;
      if (tag?.tag) update("serverTag", {
        tag: tag.tag,
        guildId: tag.identityGuildId || tag.identity_guild_id,
        badge: tag.badge || ""
      }, true);
    }
  })) : null)))) : null, section[0] === "pictures" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 0,
      gap: 18
    }
  }, /* @__PURE__ */React.createElement(K.Section, {
    title: "Pictures",
    description: "Shown on your profile, in chat and in member lists for CloudCord users."
  }, /* @__PURE__ */React.createElement(MediaEditor, {
    label: "Profile picture",
    field: "avatarMedia"
  }), /* @__PURE__ */React.createElement(MediaEditor, {
    label: "Banner",
    field: "bannerMedia",
    banner: true
  }), /* @__PURE__ */React.createElement(host.ActionButton, {
    label: "Use profile picture as banner",
    muted: true,
    onPress: () => {
      let uri = host.preview.avatarMedia?.uri;
      if (!uri) {
        try {
          uri = host.realCurrentUser?.getAvatarURL?.(void 0, 1024);
        } catch {}
      }
      if (!uri) {
        host.Alert.alert("No profile picture", "Set a profile picture first.");
        return;
      }
      update("bannerMedia", {
        ...(host.preview.avatarMedia || {}),
        uri,
        name: host.preview.avatarMedia?.name || "profile-picture",
        type: host.preview.avatarMedia?.type || "image/png"
      }, true);
      host.showToast("Your profile picture is now your banner");
    }
  }), /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Simulate Nitro",
    subLabel: "Unlocks profile colors. Your banner works without it",
    value: host.preview.nitroEnabled,
    onPress: () => update("nitroEnabled", !host.preview.nitroEnabled, true)
  })), /* @__PURE__ */React.createElement(K.Section, {
    title: "About you"
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "Bio",
    hint: `${[...(host.preview.bio || "")].length}/190`
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.bio,
    placeholder: "Tell people about yourself",
    multiline: true,
    maxLength: 190,
    onChangeText: value => update("bio", value, true),
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Pronouns"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.pronouns,
    placeholder: "they/them",
    maxLength: 40,
    onChangeText: value => update("pronouns", value, true),
    placeholderTextColor: "#777"
  }))), /* @__PURE__ */React.createElement(K.Section, {
    title: "Copy a profile",
    description: "Use another person's names, pictures, colours, name style, badges, Nitro, decoration and more."
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "Who to copy",
    hint: "User ID, @username or profile link"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    value: copyId,
    placeholder: "@username or user ID",
    autoCapitalize: "none",
    autoCorrect: false,
    onChangeText: text => setCopyId(text)
  })), (() => {
    const target = host.resolveCopyTarget(copyId);
    const both = !!target && host.hasCloudCordProfile(target);
    return [["discord", both ? "Copy Discord profile" : "Copy profile"], ...(both ? [["cloudcord", "Copy CloudCord profile"]] : [])];
  })().map(([source, label]) => /* @__PURE__ */React.createElement(K.Button, {
    key: source,
    label: copying ? "Copying\u2026" : label,
    primary: source === "discord",
    disabled: copying || !copyId.trim(),
    onPress: async () => {
      const target = host.resolveCopyTarget(copyId);
      if (!target) {
        host.Alert.alert("Couldn't find that person", "Use their user ID (long-press them \u2192 Copy User ID), or the username of someone you share a server with.");
        return;
      }
      setCopying(true);
      try {
        const copied = await host.buildCopiedPreview(target, source);
        host.rootSettings.fakeProfile = {
          ...host.preview,
          ...copied,
          enabled: true,
          syncRevision: Date.now()
        };
        host.preview = host.rootSettings.fakeProfile;
        host.queueSharedPublish();
        host.clearCache();
        host.suppressOwnPullUntil = Date.now() + 15e3;
        host.refreshPreview();
        redraw();
        host.showToast("Copied " + (copied.displayName || copied.username || "their profile"));
      } catch (error) {
        host.Alert.alert("Couldn't copy", error?.message || "Try again.");
      } finally {
        setCopying(false);
      }
    }
  })))))) : null, activeTab === "cosmetics" ? /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 0,
      gap: 18
    }
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    }
  }, ["Avatar Decorations", "Profile Frames", "Profile Effects", "Nameplates"].map((name, i) => /* @__PURE__ */React.createElement(host.Pressable, {
    key: name,
    accessibilityRole: "tab",
    accessibilityState: {
      selected: gallery === i
    },
    onPress: () => setGallery(i),
    style: {
      padding: 12,
      borderRadius: 14,
      backgroundColor: gallery === i ? "#BBDFFF" : "#203650"
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/semibold",
    style: {
      color: gallery === i ? "#122840" : "#E6F1FF"
    }
  }, name)))), gallery === 0 ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Avatar decoration",
    description: "The frame around your profile picture."
  }, /* @__PURE__ */React.createElement(K.CurrentRow, {
    label: host.preview.avatarDecoration ? decorations.find(item => item.uri === host.preview.avatarDecoration)?.label || "Decoration" : null,
    image: host.preview.avatarDecoration || void 0,
    onRemove: () => {
      update("avatarDecoration", "", true);
      update("avatarDecorationSku", "", true);
    }
  }), archiveAssets.size ? /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Archived decorations",
    subLabel: "Browse the bundled collection, including older designs",
    value: archivedOnly,
    onPress: () => setArchivedOnly(!archivedOnly)
  }) : null, /* @__PURE__ */React.createElement(K.ChoiceGrid, {
    SearchInput: host.TextInput,
    items: archivedOnly && archiveAssets.size ? decorations.filter(item => archiveAssets.has(item.asset)) : decorations,
    keyOf: item => `${item.asset}:${item.skuId}`,
    labelOf: item => item.label,
    imageOf: item => item.uri,
    isSelected: item => item.uri === host.preview.avatarDecoration || !!host.preview.avatarDecoration && host.decorationAsset(host.preview.avatarDecoration) === item.asset,
    onPick: item => {
      update("avatarDecoration", item.uri, true);
      update("avatarDecorationSku", item.skuId || host.decorationSkuFor(item.asset), true);
    },
    noneLabel: "No decoration",
    noneSelected: !host.preview.avatarDecoration,
    onNone: () => {
      update("avatarDecoration", "", true);
      update("avatarDecorationSku", "", true);
    },
    status: {
      loading: decorationsLoading && !decorations.length
    }
  })) : null, gallery === 1 ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Profile frame",
    description: "A decorative frame around and above your profile card. On mobile only the top part shows."
  }, /* @__PURE__ */React.createElement(K.CurrentRow, {
    label: host.preview.profileFrame ? catalog?.frames.find(item => item.skuId === host.preview.profileFrame?.skuId)?.label || "Profile frame" : null,
    image: catalog?.frames.find(item => item.skuId === host.preview.profileFrame?.skuId)?.preview,
    onRemove: () => update("profileFrame", null, true)
  }), /* @__PURE__ */React.createElement(K.ChoiceGrid, {
    SearchInput: host.TextInput,
    items: catalog?.frames || [],
    keyOf: item => item.skuId,
    labelOf: item => item.label,
    imageOf: item => item.preview,
    isSelected: item => item.skuId === host.preview.profileFrame?.skuId,
    onPick: item => update("profileFrame", {
      skuId: item.skuId
    }, true),
    noneLabel: "No frame",
    noneSelected: !host.preview.profileFrame,
    onNone: () => update("profileFrame", null, true),
    status: catalogStatus,
    onRetry: () => loadCatalog(true)
  })) : null, gallery === 2 ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Profile effect",
    description: "An animated effect that plays over your profile card. Discord's Reduced Motion setting stops its animation."
  }, /* @__PURE__ */React.createElement(K.CurrentRow, {
    label: host.preview.profileEffect ? catalog?.effects.find(item => item.skuId === host.preview.profileEffect?.skuId)?.title || "Profile effect" : null,
    image: catalog?.effects.find(item => item.skuId === host.preview.profileEffect?.skuId)?.preview,
    onRemove: () => update("profileEffect", null, true)
  }), /* @__PURE__ */React.createElement(K.ChoiceGrid, {
    SearchInput: host.TextInput,
    items: catalog?.effects || [],
    keyOf: item => item.skuId,
    labelOf: item => item.title,
    imageOf: item => item.preview,
    isSelected: item => item.skuId === host.preview.profileEffect?.skuId,
    onPick: item => update("profileEffect", {
      skuId: item.skuId
    }, true),
    noneLabel: "No effect",
    noneSelected: !host.preview.profileEffect,
    onNone: () => update("profileEffect", null, true),
    status: catalogStatus,
    onRetry: () => loadCatalog(true)
  })) : null, gallery === 3 ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Nameplate",
    description: "The background behind your name in member lists and DMs."
  }, /* @__PURE__ */React.createElement(K.CurrentRow, {
    wide: true,
    label: host.preview.nameplate ? host.preview.nameplate.label || "Nameplate" : null,
    image: host.preview.nameplate ? host.nameplateAssetURL(host.preview.nameplate.asset) : void 0,
    onRemove: () => update("nameplate", null, true)
  }), /* @__PURE__ */React.createElement(K.ChoiceGrid, {
    SearchInput: host.TextInput,
    wide: true,
    items: catalog?.nameplates || [],
    keyOf: item => item.skuId,
    labelOf: item => item.label,
    imageOf: item => host.nameplateAssetURL(item.asset),
    isSelected: item => item.skuId === host.preview.nameplate?.skuId,
    onPick: item => update("nameplate", {
      skuId: item.skuId,
      asset: item.asset,
      label: item.label,
      palette: item.palette
    }, true),
    noneLabel: "No nameplate",
    noneSelected: !host.preview.nameplate,
    onNone: () => update("nameplate", null, true),
    status: catalogStatus,
    onRetry: () => loadCatalog(true)
  })) : null)) : null, section[0] === "activity" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 0,
      gap: 18
    }
  }, /* @__PURE__ */React.createElement(K.Section, {
    title: "Status",
    description: "Seen by people using CloudCord. Only changes how you look while you're actually online."
  }, /* @__PURE__ */React.createElement(K.Chips, {
    value: host.preview.presenceStatus || "",
    onChange: value => update("presenceStatus", value || null, true),
    options: [{
      value: "",
      label: "Real status"
    }, ...host.PRESENCE_STATUSES.map(value => ({
      value,
      label: {
        online: "Online",
        idle: "Idle",
        dnd: "Do Not Disturb",
        invisible: "Invisible"
      }[value],
      dot: {
        online: "#23a55a",
        idle: "#f0b232",
        dnd: "#f23f43",
        invisible: "#80848e"
      }[value]
    }))]
  })), /* @__PURE__ */React.createElement(K.Section, {
    title: "Custom status"
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "Emoji"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.customStatus?.emoji || "",
    placeholder: "Emoji (optional)",
    maxLength: 8,
    onChangeText: value => update("customStatus", {
      text: host.preview.customStatus?.text || "",
      emoji: value
    }, true),
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Text"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.customStatus?.text || "",
    placeholder: "What's on your mind?",
    maxLength: 128,
    onChangeText: value => update("customStatus", {
      text: value,
      emoji: host.preview.customStatus?.emoji
    }, true),
    placeholderTextColor: "#777"
  })), host.preview.customStatus ? /* @__PURE__ */React.createElement(host.ActionButton, {
    label: "Clear custom status",
    muted: true,
    onPress: () => update("customStatus", null, true)
  }) : null), /* @__PURE__ */React.createElement(K.Section, {
    title: "Activity"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    value: host.preview.customActivity ? host.preview.customActivity.type : -1,
    onChange: value => update("customActivity", value < 0 ? null : {
      name: "",
      details: "",
      state: "",
      ...(host.preview.customActivity || {}),
      type: value
    }, true),
    options: [{
      value: -1,
      label: "None"
    }, ...host.ACTIVITY_TYPES.map(type => ({
      value: type.value,
      label: type.label
    }))]
  }), host.preview.customActivity ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(K.Field, {
    label: host.preview.customActivity.type === 1 ? "What you're streaming" : "Name",
    error: !host.preview.customActivity.name?.trim() ? "Add a name or the activity won't show." : void 0
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.customActivity.name,
    placeholder: "Game, stream, song or show",
    maxLength: 128,
    onChangeText: value => update("customActivity", {
      ...host.preview.customActivity,
      name: value
    }, true),
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Details (optional)"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.customActivity.details || "",
    maxLength: 128,
    onChangeText: value => update("customActivity", {
      ...host.preview.customActivity,
      details: value
    }, true),
    placeholderTextColor: "#777"
  })), host.preview.customActivity.type === 1 ? /* @__PURE__ */React.createElement(K.Field, {
    label: "Stream link",
    error: host.preview.customActivity.url && !host.streamURL(host.preview.customActivity.url) ? "Not a stream link Discord accepts. Use twitch.tv/yourname or a YouTube video link (youtube.com/watch?v=\u2026)." : void 0,
    hint: "Use twitch.tv/yourname or a YouTube video link (youtube.com/watch?v=\u2026, youtu.be/\u2026 or youtube.com/live/\u2026). Channel pages don't count."
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.customActivity.url || "",
    placeholder: "https://twitch.tv/yourname",
    autoCapitalize: "none",
    autoCorrect: false,
    onChangeText: value => update("customActivity", {
      ...host.preview.customActivity,
      url: value
    }, true),
    placeholderTextColor: "#777"
  })) : null) : null)))) : null, section[0] === "badges" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 0,
      gap: 18
    }
  }, /* @__PURE__ */React.createElement(K.Section, {
    title: "Dates",
    description: "Leave empty to use your real dates."
  }, /* @__PURE__ */React.createElement(host.DateInput, {
    label: "Account created",
    value: host.preview.createdAt,
    onSave: value => update("createdAt", value, true)
  }), /* @__PURE__ */React.createElement(host.DateInput, {
    label: "Member since",
    value: host.preview.signupDate,
    onSave: value => update("signupDate", value, true)
  })))), /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 0,
      gap: 18
    }
  }, /* @__PURE__ */React.createElement(K.Section, {
    title: "Badges",
    description: "Pick as many as you like."
  }, /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Use only selected badges",
    subLabel: "Turn off to include your Discord badges too",
    value: host.preview.replaceBadges,
    onPress: () => update("replaceBadges", !host.preview.replaceBadges, true)
  }), /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Require sync for CloudCord badges",
    subLabel: "Turn off to keep CloudCord badges visible on this device without sync",
    value: host.preview.hideBadgesWhenSyncOff === true,
    onPress: () => update("hideBadgesWhenSyncOff", !host.preview.hideBadgesWhenSyncOff, true)
  }), /* @__PURE__ */React.createElement(K.BadgeGrid, {
    items: host.BADGES.filter(([id]) => !host.EXPERIMENTAL_BADGE_GROUPS.some(group => group.tiers.some(tier => tier.id === id))).map(([id, label,, icon]) => ({
      key: id,
      label,
      icon,
      active: !!host.preview.selectedBadges?.[id],
      onPress: () => {
        setDetailBadge(id);
        update("selectedBadges", {
          ...host.preview.selectedBadges,
          [id]: !host.preview.selectedBadges?.[id]
        }, true);
      }
    }))
  }), (() => {
    const picks = host.BADGES.filter(([key2]) => host.preview.selectedBadges?.[key2]);
    const selected = picks.find(([key2]) => key2 === detailBadge) || picks[0];
    if (!selected) return null;
    const [key, label] = selected;
    const legacy = ["early", "vdev", "mod"].includes(key);
    const descriptions = {
      early: "Subscribed to Nitro before October 11, 2018.",
      partner: "Owner of a Discord Partner server.",
      hypesquad: "Member of HypeSquad Events.",
      bug1: "Recognized for reporting bugs to Discord.",
      bug2: "Recognized for exceptional bug reporting.",
      active: "Recognized for developing an active Discord app.",
      bravery: "Member of HypeSquad House Bravery.",
      brilliance: "Member of HypeSquad House Brilliance.",
      balance: "Member of HypeSquad House Balance.",
      quest: "Completed a Discord Quest.",
      staff: "For members of the Discord team.",
      vdev: "Recognizes early verified bot developers.",
      mod: "For alumni of Discord\u2019s moderator programs."
    };
    return /* @__PURE__ */React.createElement(host.View, {
      key,
      style: {
        gap: 12
      }
    }, /* @__PURE__ */React.createElement(host.ScrollView, {
      horizontal: true,
      keyboardShouldPersistTaps: "handled",
      contentContainerStyle: {
        gap: 8
      }
    }, picks.map(([id, name,, uri]) => /* @__PURE__ */React.createElement(host.Pressable, {
      key: id,
      accessibilityLabel: name,
      accessibilityRole: "button",
      accessibilityState: {
        selected: key === id
      },
      onPress: () => setDetailBadge(id),
      style: {
        padding: 10,
        borderRadius: 12,
        backgroundColor: id === key ? "#5865f24a" : "#8899aa1a"
      }
    }, /* @__PURE__ */React.createElement(host.Image, {
      source: {
        uri
      },
      style: {
        width: 24,
        height: 24
      }
    })))), /* @__PURE__ */React.createElement(host.View, {
      style: {
        borderRadius: 16,
        padding: 16,
        gap: 8,
        backgroundColor: "#8899aa20"
      }
    }, /* @__PURE__ */React.createElement(host.Text, {
      variant: "text-xs/bold",
      style: {
        color: mutedInk
      }
    }, legacy ? "CUSTOM PREVIEW  \u2022  LEGACY" : "CUSTOM PREVIEW"), /* @__PURE__ */React.createElement(host.Text, {
      variant: "heading-md/semibold",
      style: {
        color: ink
      }
    }, label), descriptions[key] ? /* @__PURE__ */React.createElement(host.Text, {
      style: {
        color: ink
      }
    }, descriptions[key]) : null, /* @__PURE__ */React.createElement(host.Text, {
      variant: "text-xs/normal",
      style: {
        color: mutedInk
      }
    }, "Badge preview only.")));
  })(), host.preview.selectedBadges?.oldname ? /* @__PURE__ */React.createElement(host.View, {
    style: {
      gap: 8,
      marginTop: 4
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/bold",
    style: {
      color: ink
    }
  }, "Previous username displayed in tooltip"), /* @__PURE__ */React.createElement(host.TextInput, {
    defaultValue: host.preview.oldName,
    placeholder: "OldUser#0000",
    placeholderTextColor: "#777",
    autoCapitalize: "none",
    autoCorrect: false,
    onChangeText: value => update("oldName", value, true),
    style: {
      color: "#fff",
      backgroundColor: "#1e1f22",
      borderRadius: 9,
      padding: 12
    }
  })) : null), /* @__PURE__ */React.createElement(K.Section, {
    title: "Nitro badge",
    description: "Changes with how long you've had Nitro."
  }, /* @__PURE__ */React.createElement(K.BadgeGrid, {
    items: [{
      key: "none",
      label: "None",
      active: !host.preview.nitroEnabled,
      onPress: () => update("nitroEnabled", false, true)
    }, ...host.NITRO_DURATIONS.map(months => ({
      key: String(months),
      label: host.NITRO_LABELS.get(months) || host.durationLabel(months),
      icon: host.milestoneIcon(months, host.NITRO_ICONS),
      active: host.preview.nitroEnabled && host.preview.nitroMonths === months,
      onPress: () => {
        update("nitroEnabled", true, true);
        update("nitroMonths", months, true);
      }
    }))]
  }), host.preview.nitroEnabled ? /* @__PURE__ */React.createElement(host.View, {
    style: {
      gap: 8
    }
  }, /* @__PURE__ */React.createElement(host.DateInput, {
    label: "Nitro since",
    value: host.preview.nitroSince || "",
    onSave: value => update("nitroSince", value, true)
  }), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/normal",
    style: {
      color: mutedInk
    }
  }, "Subscriber since ", host.shortDate(host.nitroSinceFor(host.preview.nitroMonths, host.preview.nitroSince)))) : null), /* @__PURE__ */React.createElement(K.Section, {
    title: "Server booster"
  }, /* @__PURE__ */React.createElement(K.BadgeGrid, {
    items: host.BOOST_DURATIONS.map(months => ({
      key: String(months),
      label: host.boosterLabel(months),
      icon: months ? host.milestoneIcon(months, host.BOOST_ICONS) : void 0,
      active: host.preview.boostMonths === months,
      onPress: () => update("boostMonths", months, true)
    }))
  })), /* @__PURE__ */React.createElement(K.Section, {
    title: "Gifting"
  }, /* @__PURE__ */React.createElement(K.BadgeGrid, {
    items: [{
      key: "none",
      label: "None",
      active: host.preview.giftLevel < 0,
      onPress: () => update("giftLevel", -1, true)
    }, ...host.GIFT_LEVELS.map((gift, index) => ({
      key: gift.name,
      label: gift.name,
      icon: gift.icon,
      active: host.preview.giftLevel === index,
      onPress: () => update("giftLevel", index, true)
    }))]
  })), host.EXPERIMENTAL_BADGE_GROUPS.length ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Games played, hours and milestones"
  }, host.EXPERIMENTAL_BADGE_GROUPS.map(group => {
    const picked = group.tiers.find(tier => host.preview.selectedBadges?.[tier.id]);
    const badge = host.ACTIVITY_BADGES.find(item => item.key === group.id);
    const tierIndex = picked && badge ? badge.tiers.findIndex(([name]) => name === picked.name) : -1;
    const unit = group.id === "account_age" ? "Years" : group.id === "game_variety" ? "Games played" : "Hours";
    return /* @__PURE__ */React.createElement(host.View, {
      key: group.id,
      style: {
        gap: 8
      }
    }, /* @__PURE__ */React.createElement(host.ActionButton, {
      label: `${group.label}: ${picked?.name || "None"}`,
      muted: true,
      onPress: () => chooseExperimentalBadge(group)
    }), /* @__PURE__ */React.createElement(K.Field, {
      label: unit + " shown on the badge",
      hint: "Leave blank to use the badge tier."
    }, /* @__PURE__ */React.createElement(host.TextInput, {
      defaultValue: host.preview.activityAmounts?.[group.id] != null ? String(host.preview.activityAmounts[group.id]) : "",
      placeholder: tierIndex >= 0 && badge ? String(badge.tiers[tierIndex][1]) : "",
      keyboardType: "number-pad",
      onChangeText: text => {
        const next = {
          ...(host.preview.activityAmounts || {})
        };
        const clean = text.replace(/[^0-9]/g, "");
        if (clean) next[group.id] = Math.min(Number(clean), 1e6);else delete next[group.id];
        update("activityAmounts", next, true);
      }
    })), badge && host.preview.activityAmounts?.[group.id] != null ? /* @__PURE__ */React.createElement(host.View, {
      style: {
        gap: 8,
        padding: 12,
        borderRadius: 14,
        backgroundColor: "#8494b821"
      }
    }, /* @__PURE__ */React.createElement(host.Text, {
      variant: "text-xs/medium",
      style: {
        color: mutedInk
      }
    }, "BADGE PREVIEW"), /* @__PURE__ */React.createElement(host.Text, {
      variant: "heading-md/semibold",
      style: {
        color: ink
      }
    }, badge.label(Number(host.preview.activityAmounts[group.id]))), /* @__PURE__ */React.createElement(host.Text, {
      style: {
        color: mutedInk
      }
    }, picked?.name || "No tier selected"), /* @__PURE__ */React.createElement(host.ActionButton, {
      label: "Match tier to amount",
      muted: true,
      onPress: () => {
        const amount = Number(host.preview.activityAmounts?.[group.id]);
        const match = [...badge.tiers].reverse().find(([, minimum]) => amount >= Number(minimum));
        const tier = group.tiers.find(item => item.name === match?.[0]);
        if (!tier) return host.showToast("Below the first tier. Choose a tier manually.");
        const selected = {
          ...host.preview.selectedBadges
        };
        for (const item of group.tiers) delete selected[item.id];
        selected[tier.id] = true;
        update("selectedBadges", selected, true);
      }
    })) : null);
  })) : null, /* @__PURE__ */React.createElement(K.Section, {
    title: "Badge order",
    description: "Turn badges on to include them on your profile. Use the arrows to reorder them."
  }, host.editableBadgeRows().map((badge, index, rows) => /* @__PURE__ */React.createElement(host.View, {
    key: badge.id,
    style: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingVertical: 6
    }
  }, /* @__PURE__ */React.createElement(host.Image, {
    source: badge.source || {
      uri: badge.iconSrc || (/^[a-f0-9]{32}$/i.test(badge.icon || "") ? `https://cdn.discordapp.com/badge-icons/${badge.icon}.png` : badge.icon)
    },
    style: {
      width: 22,
      height: 22,
      opacity: host.preview.hiddenBadgeIds.includes(badge.id) ? 0.4 : 1,
      ...(badge.id.startsWith("cloudcord-official-") ? {
        tintColor: host.safeStore("ThemeStore")?.theme === "light" ? "#000000" : "#ffffff"
      } : {})
    },
    resizeMode: "contain"
  }), /* @__PURE__ */React.createElement(host.View, {
    style: {
      flex: 1
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/semibold",
    style: {
      color: ink
    }
  }, badge.description || badge.id.replace(/_/g, " ").replace(/\b\w/g, letter => letter.toUpperCase()))), /* @__PURE__ */React.createElement(host.Pressable, {
    accessibilityRole: "switch",
    accessibilityState: {
      checked: !host.preview.hiddenBadgeIds.includes(badge.id)
    },
    accessibilityLabel: (badge.description || badge.id) + " on profile",
    onPress: () => update("hiddenBadgeIds", host.preview.hiddenBadgeIds.includes(badge.id) ? host.preview.hiddenBadgeIds.filter(id => id !== badge.id) : [...host.preview.hiddenBadgeIds, badge.id], true),
    style: {
      padding: 12,
      borderRadius: 12,
      backgroundColor: host.preview.hiddenBadgeIds.includes(badge.id) ? "#304056" : "#BBDFFF"
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium",
    style: {
      color: host.preview.hiddenBadgeIds.includes(badge.id) ? "white" : "#132E45"
    }
  }, host.preview.hiddenBadgeIds.includes(badge.id) ? "Off" : "On")), [-1, 1].map(direction => /* @__PURE__ */React.createElement(host.Pressable, {
    key: direction,
    accessibilityRole: "button",
    accessibilityLabel: direction === -1 ? "Move badge up" : "Move badge down",
    disabled: direction === -1 ? index === 0 : index === rows.length - 1,
    onPress: () => update("badgeOrder", host.moveBadgeOrder(host.editableBadgeRows().map(row => row.id), badge.id, direction), true),
    style: {
      padding: 8,
      opacity: (direction === -1 ? index === 0 : index === rows.length - 1) ? 0.3 : 1
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "heading-md/semibold",
    style: {
      color: ink
    }
  }, direction === -1 ? "\u2191" : "\u2193"))))), /* @__PURE__ */React.createElement(host.ActionButton, {
    muted: true,
    label: "Reset Badge Layout",
    onPress: () => {
      update("hiddenBadgeIds", [], true);
      update("badgeOrder", [], true);
    }
  }))))) : null, section[0] === "social" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 0,
      gap: 12
    }
  }, /* @__PURE__ */React.createElement(K.Section, {
    title: "Contact preview",
    description: "Only visible here. Clears when you close the editor."
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "Email"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    value: contact.email,
    autoCapitalize: "none",
    autoCorrect: false,
    keyboardType: "email-address",
    placeholder: "name@example.com",
    maxLength: 254,
    onChangeText: email => setContact(old => ({
      ...old,
      email
    }))
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Phone"
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    value: contact.phone,
    keyboardType: "phone-pad",
    placeholder: "+1 555 0100",
    maxLength: 32,
    onChangeText: phone => setContact(old => ({
      ...old,
      phone
    }))
  })), /* @__PURE__ */React.createElement(host.Text, {
    style: {
      color: ink
    }
  }, contact.email || "No email", " \u2022 ", contact.phone || "No phone"), /* @__PURE__ */React.createElement(host.ActionButton, {
    label: "Clear contact preview",
    muted: true,
    onPress: () => setContact({
      email: "",
      phone: ""
    })
  })))), /* @__PURE__ */React.createElement(host.ActionButton, {
    muted: true,
    label: expanded.social ? "Close connections" : "Edit connections",
    onPress: () => flip("social")
  }), expanded.social ? /* @__PURE__ */React.createElement(host.Card, null, /* @__PURE__ */React.createElement(host.CustomSocialEditor, {
    data: host.preview,
    onChange: value => {
      host.rootSettings.fakeProfile = {
        ...host.preview,
        ...value,
        syncRevision: Date.now()
      };
      host.preview = host.rootSettings.fakeProfile;
      host.queueSharedPublish();
      host.clearCache();
      host.suppressOwnPullUntil = Date.now() + 15e3;
      host.refreshPreview();
      redraw();
    },
    resolveUser: async id => {
      let shared = host.sharedProfiles.get(id);
      if (!shared && !host.isCurrentUser(id)) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 1e4);
        try {
          const response = await fetch(`${host.SHARED_PROFILE_API}/v1/profiles/user/${encodeURIComponent(id)}`, {
            signal: controller.signal
          });
          if (response.ok) {
            const payload = await response.json();
            shared = payload?.profile ?? payload;
            host.sharedProfiles.set(id, shared);
          }
        } catch {} finally {
          clearTimeout(timeout);
        }
      }
      if (host.isCurrentUser(id) && host.preview.enabled) shared = await host.ownSharedProfile();
      const user = host.safeStore("UserStore")?.getUser?.(id);
      if (!shared && !user) return null;
      const profile = host.safeStore("UserProfileStore")?.getUserProfile?.(id);
      const flags = Number(shared?.badgeFlags ?? user?.publicFlags ?? user?.public_flags ?? 0);
      const customIds = Array.isArray(shared?.customBadgeIds) ? shared.customBadgeIds : [];
      let nativeAvatar = host.customDiscordMediaURL("avatars", id, user?.avatar);
      try {
        nativeAvatar = user?.getAvatarURL?.() || nativeAvatar;
      } catch {}
      return {
        username: shared?.username || user?.username || "",
        displayName: shared?.globalName || shared?.displayName || user?.globalName || user?.global_name || "",
        avatar: shared?.avatar || nativeAvatar,
        banner: shared?.banner || host.customDiscordMediaURL("banners", id, profile?.banner ?? user?.banner),
        bio: shared?.bio ?? profile?.bio ?? "",
        badges: host.BADGES.filter(([,, flag,, customId]) => customId ? customIds.includes(customId) : flag && (flags & flag) !== 0).map(([, name,, icon]) => ({
          name,
          icon
        }))
      };
    }
  })) : null) : null, section[0] === "badges" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.ActionButton, {
    muted: true,
    label: expanded.custom ? "Close custom badges" : "Manage custom badges",
    onPress: () => flip("custom")
  }), expanded.custom ? /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 16
    }
  }, /* @__PURE__ */React.createElement(host.CustomBadgeBeta, null))) : null) : null, section[0] === "saved" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.ActionButton, {
    muted: true,
    label: expanded.saved ? "Close saved looks" : "Browse saved looks",
    onPress: () => flip("saved")
  }), expanded.saved ? /* @__PURE__ */React.createElement(host.SavedProfiles, {
    key: editorOwner.current ?? "",
    ownerId: editorOwner.current,
    current: host.preview,
    realUser: host.realCurrentUser,
    catalog,
    onUse: data => {
      if (!editorOwner.current || editorOwner.current !== host.currentUserId) return;
      const backup = host.ownedTemplateBackup(editorOwner.current);
      const restored = host.loadSavedLook(backup || host.preview, data);
      if (backup) host.clearTemplateBackup();
      for (const field of ["avatarMedia", "bannerMedia"]) {
        if (restored[field]) host.unmarkMediaCleared(field);else host.markMediaCleared(field);
      }
      host.rootSettings.fakeProfile = restored;
      host.preview = host.rootSettings.fakeProfile;
      host.queueSharedPublish();
      host.clearCache();
      host.suppressOwnPullUntil = Date.now() + 15e3;
      host.refreshPreview();
      redraw();
    }
  }) : null, /* @__PURE__ */React.createElement(host.ActionButton, {
    muted: true,
    label: expanded.templates ? "Close templates" : "Browse templates",
    onPress: () => flip("templates")
  }), expanded.templates ? /* @__PURE__ */React.createElement(host.ProfileTemplates, {
    ownerId: editorOwner.current,
    current: host.preview,
    onPreview: data => {
      const ownerId = editorOwner.current;
      if (!ownerId || ownerId !== host.currentUserId) return;
      const backup = host.ownedTemplateBackup(ownerId);
      if (data) {
        const original = backup || host.preview;
        if (!backup) {
          host.rootSettings.fakeProfilePreviewOwner = ownerId;
          host.rootSettings.fakeProfilePreviewBackup = JSON.parse(JSON.stringify(original));
        }
        host.rootSettings.fakeProfile = {
          ...original,
          avatarDecoration: null,
          avatarDecorationSku: null,
          profileEffect: null,
          profileFrame: null,
          nameplate: null,
          bannerMedia: null,
          profileColorsEnabled: false,
          ...data,
          enabled: true
        };
      } else if (backup) {
        host.rootSettings.fakeProfile = backup;
        host.clearTemplateBackup();
      } else return;
      host.preview = host.rootSettings.fakeProfile;
      host.clearCache();
      host.suppressOwnPullUntil = data ? Date.now() + 24 * 36e5 : Date.now() + 15e3;
      host.refreshPreview();
      redraw();
    },
    onUse: data => {
      if (!editorOwner.current || editorOwner.current !== host.currentUserId) return;
      const restored = host.loadSavedLook(host.preview, data);
      for (const field of ["avatarMedia", "bannerMedia"]) {
        if (restored[field]) host.unmarkMediaCleared(field);else host.markMediaCleared(field);
      }
      host.rootSettings.fakeProfile = restored;
      host.preview = host.rootSettings.fakeProfile;
      host.queueSharedPublish();
      host.clearCache();
      host.suppressOwnPullUntil = Date.now() + 15e3;
      host.refreshPreview();
      redraw();
    }
  }) : null) : null, section[0] === "social" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.ActionButton, {
    muted: true,
    label: expanded.others ? "Close other profiles" : "Manage other profiles",
    onPress: () => flip("others")
  }), expanded.others ? /* @__PURE__ */React.createElement(host.Card, null, /* @__PURE__ */React.createElement(host.LocalProfiles, {
    badges: host.BADGES,
    refresh: () => {
      host.clearCache();
      host.refreshPreview();
      redraw();
    },
    nitroOptions: host.NITRO_DURATIONS.map((months, index) => ({
      value: index,
      label: host.NITRO_LABELS.get(months) || host.durationLabel(months)
    })),
    boostOptions: host.BOOST_MONTHS.map((months, index) => ({
      value: index,
      label: host.boosterLabel(months)
    })),
    giftOptions: host.GIFT_LEVELS.map((gift, index) => ({
      value: index,
      label: gift.name
    }))
  })) : null) : null, section[0] === "sync" ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 0,
      gap: 12
    }
  }, /* @__PURE__ */React.createElement(host.ActionButton, {
    label: "Apply preview",
    onPress: () => {
      host.diagnostics.last = "Preview refreshed";
      host.refreshPreview();
      redraw();
    }
  }), /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Keep this profile on this device only",
    value: Boolean(host.rootSettings.fakeProfileLocalOnly),
    onPress: () => {
      const value = !host.rootSettings.fakeProfileLocalOnly;
      host.rootSettings.fakeProfileLocalOnly = value;
      if (host.publishTimer) {
        clearTimeout(host.publishTimer);
        host.publishTimer = null;
      }
      if (!value) host.queueSharedPublish();
      redraw();
    }
  }), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/normal",
    style: {
      color: mutedInk
    }
  }, "Device only stops profile uploads and downloads here. A previously shared profile remains shared until replaced."), /* @__PURE__ */React.createElement(host.ActionButton, {
    label: "Use this profile on all devices",
    disabled: !canSync,
    onPress: () => void (async () => {
      const ownerId = host.currentUserId;
      if (!ownerId || !canSync) return;
      if (host.publishTimer) {
        clearTimeout(host.publishTimer);
        host.publishTimer = null;
      }
      host.rootSettings.fakeProfileLocalOnly = false;
      host.preview.syncRevision = Math.max(Date.now(), Number(host.preview.syncRevision || 0) + 1);
      host.rootSettings.fakeProfile = {
        ...host.preview,
        selectedBadges: {
          ...(host.preview.selectedBadges || {})
        }
      };
      host.preview = host.rootSettings.fakeProfile;
      host.suppressOwnPullUntil = Date.now() + 6e4;
      host.refreshPreview();
      try {
        const confirmed = await host.publishSharedProfile();
        if (confirmed && host.currentUserId === ownerId && host.profileSyncLabel() === "Synced") host.Alert.alert("Profile synced", "CloudCord accepted the current profile for sharing.");
      } catch (error) {
        if (host.currentUserId !== ownerId || host.rootSettings.fakeProfileLocalOnly) return;
        host.diagnostics.last = error?.message || "Could not sync this profile";
        host.Alert.alert("FakeProfile", host.diagnostics.last);
      }
      redraw();
    })()
  }))), /* @__PURE__ */React.createElement(host.ActionButton, {
    label: showDetails ? "Hide connection details" : "Connection details",
    muted: true,
    onPress: () => setShowDetails(!showDetails)
  }), showDetails ? /* @__PURE__ */React.createElement(host.Card, {
    border: "strong"
  }, /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 14,
      gap: 5
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/bold",
    style: {
      color: ink
    }
  }, "Diagnostics"), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "Preview hooks: ", host.diagnostics.patches), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "User source: ", host.diagnostics.userStore ? "Connected" : "Unavailable"), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "Profile source: ", host.diagnostics.profileStore ? "Connected" : "Unavailable"), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "Identity renders: ", host.diagnostics.identityMatches), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "Last identity user: ", host.diagnostics.identityUser), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "Synced names: ", host.diagnostics.identityData ? "Available" : "Not received"), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "Profile picture resolver: ", host.diagnostics.avatarResolver ? "Connected" : "Unavailable"), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "Banner resolver: ", host.diagnostics.bannerResolver ? "Connected" : "Unavailable"), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    style: {
      color: mutedInk
    }
  }, "Last action: ", host.diagnostics.last))) : null) : null))));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling FakeProfile.');
        host.setEnabled(true);
    },
    SettingsComponent() { return host ? React.createElement(FakeProfile) : null; },
    stop() { host?.setEnabled(false); host = undefined; }
});

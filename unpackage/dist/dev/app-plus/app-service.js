if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$o = {
    data() {
      return {
        showSettings: false,
        step: 1,
        ip: "",
        meetingOptions: ["无", "党委会议"],
        meetingIndex: 0
      };
    },
    methods: {
      openSettings() {
        this.showSettings = true;
        this.step = 1;
      },
      closeSettings() {
        this.showSettings = false;
      },
      nextStep() {
        this.step = 2;
      },
      prevStep() {
        this.step = 1;
      },
      onMeetingChange(e) {
        this.meetingIndex = Number(e.detail.value);
      },
      saveSettings() {
        this.showSettings = false;
        if (this.meetingIndex === 0) {
          uni.navigateTo({ url: "/pages/login-admin/index" });
        } else {
          uni.navigateTo({ url: "/pages/login-meeting/index" });
        }
      }
    }
  };
  function _sfc_render$n(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "landscape" }, [
        vue.createElementVNode("view", { class: "bg" }),
        vue.createElementVNode("view", { class: "overlay" }),
        vue.createElementVNode("view", { class: "content" }, [
          vue.createElementVNode("view", { class: "title-cn" }, "欢迎参会"),
          vue.createElementVNode("view", { class: "title-en" }, "WELCOME TO THE MEETING"),
          vue.createElementVNode("view", { class: "slogan-cn" }, "绽放会议光芒，成就灿烂人生"),
          vue.createElementVNode("view", { class: "slogan-en" }, "BLOOMING THE RADIANCE OF MEETINGS, ACHIEVING A BRILLIANT LIFE")
        ]),
        vue.createElementVNode("view", { class: "footer" }, [
          vue.createElementVNode("text", { class: "version" }, "客户端软件 V4.0"),
          vue.createElementVNode("text", {
            class: "settings",
            onClick: _cache[0] || (_cache[0] = (...args) => $options.openSettings && $options.openSettings(...args))
          }, "设置")
        ]),
        $data.showSettings ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "modal-mask",
          onClick: _cache[7] || (_cache[7] = (...args) => $options.closeSettings && $options.closeSettings(...args))
        }, [
          vue.createElementVNode("view", {
            class: "modal-card",
            onClick: _cache[6] || (_cache[6] = vue.withModifiers(() => {
            }, ["stop"]))
          }, [
            vue.createElementVNode("view", { class: "modal-title" }, "初始设置"),
            vue.createElementVNode("view", { class: "modal-step" }, [
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["step-item", { active: $data.step === 1 }])
                },
                "1. IP地址",
                2
                /* CLASS */
              ),
              vue.createElementVNode("view", { class: "step-divider" }),
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["step-item", { active: $data.step === 2 }])
                },
                "2. 会议室",
                2
                /* CLASS */
              )
            ]),
            $data.step === 1 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "form"
            }, [
              vue.createElementVNode("view", { class: "form-label" }, "IP地址"),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  class: "form-input",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.ip = $event),
                  placeholder: "请输入IP地址"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $data.ip]
              ])
            ])) : (vue.openBlock(), vue.createElementBlock("view", {
              key: 1,
              class: "form"
            }, [
              vue.createElementVNode("view", { class: "form-label" }, "会议室"),
              vue.createElementVNode("picker", {
                mode: "selector",
                range: $data.meetingOptions,
                value: $data.meetingIndex,
                onChange: _cache[2] || (_cache[2] = (...args) => $options.onMeetingChange && $options.onMeetingChange(...args))
              }, [
                vue.createElementVNode("view", { class: "picker" }, [
                  vue.createElementVNode(
                    "text",
                    null,
                    vue.toDisplayString($data.meetingOptions[$data.meetingIndex]),
                    1
                    /* TEXT */
                  )
                ])
              ], 40, ["range", "value"])
            ])),
            vue.createElementVNode("view", { class: "modal-actions" }, [
              $data.step === 2 ? (vue.openBlock(), vue.createElementBlock("button", {
                key: 0,
                class: "btn ghost",
                onClick: _cache[3] || (_cache[3] = (...args) => $options.prevStep && $options.prevStep(...args))
              }, "上一步")) : vue.createCommentVNode("v-if", true),
              $data.step === 1 ? (vue.openBlock(), vue.createElementBlock("button", {
                key: 1,
                class: "btn",
                onClick: _cache[4] || (_cache[4] = (...args) => $options.nextStep && $options.nextStep(...args))
              }, "下一步")) : vue.createCommentVNode("v-if", true),
              $data.step === 2 ? (vue.openBlock(), vue.createElementBlock("button", {
                key: 2,
                class: "btn",
                onClick: _cache[5] || (_cache[5] = (...args) => $options.saveSettings && $options.saveSettings(...args))
              }, "保存")) : vue.createCommentVNode("v-if", true)
            ])
          ])
        ])) : vue.createCommentVNode("v-if", true)
      ])
    ]);
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["render", _sfc_render$n], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/index/index.vue"]]);
  const _sfc_main$n = {
    methods: {
      goHome() {
        uni.navigateTo({ url: "/pages/home/index" });
      }
    }
  };
  function _sfc_render$m(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "bg" }),
      vue.createElementVNode("view", { class: "overlay" }),
      vue.createElementVNode("view", { class: "brand" }, [
        vue.createElementVNode("view", { class: "brand-title" }, "智能无纸化会议系统"),
        vue.createElementVNode("view", { class: "brand-sub" }, "后台管理端")
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "card-title" }, "后台管理登录"),
        vue.createElementVNode("input", {
          class: "input",
          placeholder: "请输入账号"
        }),
        vue.createElementVNode("input", {
          class: "input",
          placeholder: "请输入密码",
          password: ""
        }),
        vue.createElementVNode("button", {
          class: "btn",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.goHome && $options.goHome(...args))
        }, "登 录")
      ])
    ]);
  }
  const PagesLoginAdminIndex = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["render", _sfc_render$m], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/login-admin/index.vue"]]);
  const _sfc_main$m = {
    methods: {
      goHome() {
        uni.navigateTo({ url: "/pages/home/index" });
      }
    }
  };
  function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "bg" }),
      vue.createElementVNode("view", { class: "overlay" }),
      vue.createElementVNode("view", { class: "brand" }, [
        vue.createElementVNode("view", { class: "brand-title" }, "智能无纸化会议系统"),
        vue.createElementVNode("view", { class: "brand-sub" }, "会议人员登录")
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "card-title" }, "会议人员登录"),
        vue.createElementVNode("input", {
          class: "input",
          placeholder: "请输入姓名/工号"
        }),
        vue.createElementVNode("input", {
          class: "input",
          placeholder: "请输入密码",
          password: ""
        }),
        vue.createElementVNode("button", {
          class: "btn",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.goHome && $options.goHome(...args))
        }, "登 录")
      ])
    ]);
  }
  const PagesLoginMeetingIndex = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["render", _sfc_render$l], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/login-meeting/index.vue"]]);
  const _sfc_main$l = {
    data() {
      return {
        floatOpen: false,
        menus: [
          { title: "会议议程", desc: "查看会议安排", path: "/pages/agenda/index" },
          { title: "会议资料", desc: "材料浏览与下载", path: "/pages/materials/index" },
          { title: "会议与会", desc: "与会情况统计", path: "/pages/attendees/index" },
          { title: "会议投票", desc: "投票表决入口", path: "/pages/vote/list" },
          { title: "会议管理", desc: "流程与控制", path: "/pages/management/index" },
          { title: "会议空间", desc: "签到与汇总", path: "/pages/space/index" }
        ],
        floatActions: [
          { key: "message", label: "消息" },
          { key: "service", label: "服务" },
          { key: "share", label: "同屏" },
          { key: "project", label: "投影" },
          { key: "vote", label: "投票" }
        ]
      };
    },
    methods: {
      go(path) {
        uni.navigateTo({ url: path });
      },
      toggleFloat() {
        this.floatOpen = !this.floatOpen;
      },
      onFloatAction(item) {
        if (item.key === "message") {
          uni.navigateTo({ url: "/pages/communication/index" });
          return;
        }
        if (item.key === "service") {
          uni.navigateTo({ url: "/pages/service/index" });
          return;
        }
        if (item.key === "vote") {
          uni.navigateTo({ url: "/pages/vote/list" });
          return;
        }
        uni.showToast({ title: "功能建设中", icon: "none" });
      }
    }
  };
  function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "topbar" }, [
        vue.createElementVNode("view", null, [
          vue.createElementVNode("view", { class: "title" }, "会议首页"),
          vue.createElementVNode("view", { class: "subtitle" }, "第十二次党委会议 · 今天")
        ]),
        vue.createElementVNode("view", { class: "status" }, "进行中")
      ]),
      vue.createElementVNode("view", { class: "card-grid" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.menus, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "card",
              key: item.title,
              onClick: ($event) => $options.go(item.path)
            }, [
              vue.createElementVNode(
                "view",
                { class: "card-title" },
                vue.toDisplayString(item.title),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "card-desc" },
                vue.toDisplayString(item.desc),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode(
        "view",
        {
          class: vue.normalizeClass(["float", { open: $data.floatOpen }])
        },
        [
          vue.createElementVNode("view", { class: "float-panel" }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.floatActions, (item) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: "float-item",
                  key: item.key,
                  onClick: ($event) => $options.onFloatAction(item)
                }, vue.toDisplayString(item.label), 9, ["onClick"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          vue.createElementVNode(
            "view",
            {
              class: "float-handle",
              onClick: _cache[0] || (_cache[0] = (...args) => $options.toggleFloat && $options.toggleFloat(...args))
            },
            vue.toDisplayString($data.floatOpen ? "收起" : "功能"),
            1
            /* TEXT */
          )
        ],
        2
        /* CLASS */
      )
    ]);
  }
  const PagesHomeIndex = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$k], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/home/index.vue"]]);
  const _sfc_main$k = {
    data() {
      return {
        messages: [
          { name: "秘书处", time: "09:10", content: "会议将在10:00准时开始，请各位提前就座。" },
          { name: "主持人", time: "09:30", content: "资料已更新至会议资料区，请确认。" },
          { name: "技术保障", time: "09:45", content: "同屏调试完成，如需协助请联系。" }
        ]
      };
    }
  };
  function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "内部沟通")
      ]),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "list"
      }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.messages, (msg, idx) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: idx
            }, [
              vue.createElementVNode("view", { class: "meta" }, [
                vue.createElementVNode(
                  "text",
                  { class: "name" },
                  vue.toDisplayString(msg.name),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "time" },
                  vue.toDisplayString(msg.time),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode(
                "view",
                { class: "content" },
                vue.toDisplayString(msg.content),
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesCommunicationIndex = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$j], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/communication/index.vue"]]);
  const _sfc_main$j = {
    data() {
      return {
        services: [
          { name: "技术保障", desc: "同屏/投影/网络" },
          { name: "会议服务", desc: "资料、设备、环境" },
          { name: "后勤支持", desc: "车辆/茶歇/物资" },
          { name: "安全保卫", desc: "现场秩序" }
        ]
      };
    }
  };
  function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "会议服务"),
        vue.createElementVNode("text", { class: "tip" }, "服务保障在线")
      ]),
      vue.createElementVNode("view", { class: "grid" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.services, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "card",
              key: item.name
            }, [
              vue.createElementVNode(
                "view",
                { class: "card-title" },
                vue.toDisplayString(item.name),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "card-desc" },
                vue.toDisplayString(item.desc),
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesServiceIndex = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$i], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/service/index.vue"]]);
  const _sfc_main$i = {
    data() {
      return {
        agenda: [
          { id: 1, title: "会议开场与通报", time: "10:00-10:10", owner: "主持人" },
          { id: 2, title: "年度重点工作汇报", time: "10:10-10:40", owner: "办公室" },
          { id: 3, title: "人事议题讨论", time: "10:40-11:10", owner: "组织部" },
          { id: 4, title: "表决与决议", time: "11:10-11:30", owner: "全体" }
        ]
      };
    },
    methods: {
      openFiles(item) {
        uni.navigateTo({ url: `/pages/agenda-files/index?title=${item.title}` });
      }
    }
  };
  function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "会议议程"),
        vue.createElementVNode("text", { class: "tip" }, "点击查看议程文件")
      ]),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "list"
      }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.agenda, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: item.id,
              onClick: ($event) => $options.openFiles(item)
            }, [
              vue.createElementVNode(
                "view",
                { class: "item-title" },
                vue.toDisplayString(item.title),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "item-meta" },
                vue.toDisplayString(item.time) + " · " + vue.toDisplayString(item.owner),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesAgendaIndex = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$h], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/agenda/index.vue"]]);
  const _sfc_main$h = {
    data() {
      return {
        title: "",
        files: [
          { name: "会议议程说明", type: "图片", size: "1.2MB", url: "/static/1.jpg", preview: true },
          { name: "汇报材料", type: "PDF", size: "2.6MB", url: "/static/1.jpg", preview: true },
          { name: "表决文件", type: "Word", size: "820KB", url: "/static/1.jpg", preview: true }
        ]
      };
    },
    onLoad(query) {
      this.title = query.title || "会议议程";
    },
    methods: {
      openFile(file) {
        if (file.preview) {
          uni.previewImage({ urls: [file.url] });
          return;
        }
        uni.showToast({ title: "正在打开文件", icon: "none" });
      }
    }
  };
  function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "议程文件"),
        vue.createElementVNode(
          "text",
          { class: "tip" },
          vue.toDisplayString($data.title),
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("view", { class: "list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.files, (file) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "file",
              key: file.name,
              onClick: ($event) => $options.openFile(file)
            }, [
              vue.createElementVNode(
                "view",
                { class: "file-title" },
                vue.toDisplayString(file.name),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "file-meta" },
                vue.toDisplayString(file.type) + " · " + vue.toDisplayString(file.size),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesAgendaFilesIndex = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/agenda-files/index.vue"]]);
  const _sfc_main$g = {
    data() {
      return {
        menuOpen: false,
        folders: ["全部资料", "议程文件", "汇报材料", "视频资料"],
        activeFolder: "全部资料",
        files: [
          { name: "会议材料汇总", type: "PDF", size: "3.1MB", url: "/static/1.jpg" },
          { name: "预算汇报", type: "PPT", size: "2.4MB", url: "/static/1.jpg" },
          { name: "会议视频记录", type: "视频", size: "58MB", url: "/static/1.jpg" },
          { name: "议题说明", type: "Word", size: "620KB", url: "/static/1.jpg" }
        ]
      };
    },
    methods: {
      goBack() {
        uni.navigateBack();
      },
      toggleMenu() {
        this.menuOpen = !this.menuOpen;
      },
      openFile(file) {
        uni.previewImage({ urls: [file.url] });
      }
    }
  };
  function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "topbar" }, [
        vue.createElementVNode("text", {
          class: "back",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.goBack && $options.goBack(...args))
        }, "返回"),
        vue.createElementVNode("text", { class: "title" }, "会议资料"),
        vue.createElementVNode("view", { class: "menu-box" }, [
          vue.createElementVNode("text", {
            class: "menu-btn",
            onClick: _cache[1] || (_cache[1] = (...args) => $options.toggleMenu && $options.toggleMenu(...args))
          }, "操作"),
          $data.menuOpen ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "menu"
          }, [
            vue.createElementVNode("view", { class: "menu-item" }, "上传批注"),
            vue.createElementVNode("view", { class: "menu-item" }, "下载至邮箱"),
            vue.createElementVNode("view", { class: "menu-item" }, "文件传阅")
          ])) : vue.createCommentVNode("v-if", true)
        ])
      ]),
      vue.createElementVNode("view", { class: "content" }, [
        vue.createElementVNode("view", { class: "folders" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.folders, (item) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: vue.normalizeClass(["folder", { active: item === $data.activeFolder }]),
                key: item,
                onClick: ($event) => $data.activeFolder = item
              }, vue.toDisplayString(item), 11, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        vue.createElementVNode("view", { class: "files" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.files, (file) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "file",
                key: file.name,
                onClick: ($event) => $options.openFile(file)
              }, [
                vue.createElementVNode(
                  "view",
                  { class: "file-title" },
                  vue.toDisplayString(file.name),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "view",
                  { class: "file-meta" },
                  vue.toDisplayString(file.type) + " · " + vue.toDisplayString(file.size),
                  1
                  /* TEXT */
                )
              ], 8, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])
    ]);
  }
  const PagesMaterialsIndex = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/materials/index.vue"]]);
  const _sfc_main$f = {
    data() {
      return {
        attendees: [
          { name: "张主任", dept: "党委办公室", status: "已签到", statusClass: "ok" },
          { name: "李委员", dept: "组织部", status: "已签到", statusClass: "ok" },
          { name: "王委员", dept: "宣传部", status: "请假", statusClass: "leave" },
          { name: "刘秘书", dept: "办公室", status: "未到", statusClass: "wait" }
        ]
      };
    }
  };
  function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "会议与会"),
        vue.createElementVNode("text", { class: "tip" }, "到场与请假情况")
      ]),
      vue.createElementVNode("view", { class: "list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.attendees, (person) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: person.name
            }, [
              vue.createElementVNode("view", null, [
                vue.createElementVNode(
                  "view",
                  { class: "name" },
                  vue.toDisplayString(person.name),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "view",
                  { class: "dept" },
                  vue.toDisplayString(person.dept),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["status", person.statusClass])
                },
                vue.toDisplayString(person.status),
                3
                /* TEXT, CLASS */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesAttendeesIndex = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/attendees/index.vue"]]);
  const _sfc_main$e = {
    data() {
      return {
        votes: [
          { id: 1, title: "会议议题表决", mode: "模式一：2选1", path: "/pages/vote/detail-2" },
          { id: 2, title: "专项资金申请", mode: "模式二：3选1", path: "/pages/vote/detail-3" },
          { id: 3, title: "自定义投票", mode: "模式三：自定义", path: "/pages/vote/detail-custom" }
        ]
      };
    },
    methods: {
      openVote(item) {
        uni.navigateTo({ url: item.path });
      }
    }
  };
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "投票列表"),
        vue.createElementVNode("text", { class: "tip" }, "选择进入投票")
      ]),
      vue.createElementVNode("view", { class: "list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.votes, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: item.id,
              onClick: ($event) => $options.openVote(item)
            }, [
              vue.createElementVNode(
                "view",
                { class: "item-title" },
                vue.toDisplayString(item.title),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "item-meta" },
                vue.toDisplayString(item.mode),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesVoteList = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/vote/list.vue"]]);
  const _sfc_main$d = {
    data() {
      return {
        selected: -1
      };
    },
    methods: {
      submit() {
        uni.navigateTo({ url: "/pages/vote/result-2" });
      }
    }
  };
  function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "投票详情（2选1）"),
        vue.createElementVNode("text", { class: "tip" }, "请选择一个选项")
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "question" }, "是否同意《专项资金申请》"),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["option", { active: $data.selected === 0 }]),
            onClick: _cache[0] || (_cache[0] = ($event) => $data.selected = 0)
          },
          "同意",
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["option", { active: $data.selected === 1 }]),
            onClick: _cache[1] || (_cache[1] = ($event) => $data.selected = 1)
          },
          "不同意",
          2
          /* CLASS */
        ),
        vue.createElementVNode("button", {
          class: "btn",
          onClick: _cache[2] || (_cache[2] = (...args) => $options.submit && $options.submit(...args))
        }, "提交投票")
      ])
    ]);
  }
  const PagesVoteDetail2 = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/vote/detail-2.vue"]]);
  const _sfc_main$c = {
    data() {
      return {
        selected: -1
      };
    },
    methods: {
      submit() {
        uni.navigateTo({ url: "/pages/vote/result-3" });
      }
    }
  };
  function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "投票详情（3选1）"),
        vue.createElementVNode("text", { class: "tip" }, "请选择一个选项")
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "question" }, "年度重点工作优先级"),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["option", { active: $data.selected === 0 }]),
            onClick: _cache[0] || (_cache[0] = ($event) => $data.selected = 0)
          },
          "方案A",
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["option", { active: $data.selected === 1 }]),
            onClick: _cache[1] || (_cache[1] = ($event) => $data.selected = 1)
          },
          "方案B",
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["option", { active: $data.selected === 2 }]),
            onClick: _cache[2] || (_cache[2] = ($event) => $data.selected = 2)
          },
          "方案C",
          2
          /* CLASS */
        ),
        vue.createElementVNode("button", {
          class: "btn",
          onClick: _cache[3] || (_cache[3] = (...args) => $options.submit && $options.submit(...args))
        }, "提交投票")
      ])
    ]);
  }
  const PagesVoteDetail3 = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/vote/detail-3.vue"]]);
  const _sfc_main$b = {
    data() {
      return {
        selected: -1,
        options: ["顺延30分钟", "顺延1小时", "不调整", "其他"]
      };
    },
    methods: {
      submit() {
        uni.navigateTo({ url: "/pages/vote/result-3" });
      }
    }
  };
  function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "投票详情（自定义）"),
        vue.createElementVNode("text", { class: "tip" }, "请选择一个选项")
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "question" }, "会议时间调整方案"),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.options, (opt, idx) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: vue.normalizeClass(["option", { active: $data.selected === idx }]),
              key: idx,
              onClick: ($event) => $data.selected = idx
            }, vue.toDisplayString(opt), 11, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        vue.createElementVNode("button", {
          class: "btn",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.submit && $options.submit(...args))
        }, "提交投票")
      ])
    ]);
  }
  const PagesVoteDetailCustom = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/vote/detail-custom.vue"]]);
  const _sfc_main$a = {
    data() {
      return {
        results: [
          { label: "同意", percent: 68 },
          { label: "不同意", percent: 32 }
        ]
      };
    }
  };
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "投票结果（2选1）")
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.results, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "result",
              key: item.label
            }, [
              vue.createElementVNode(
                "view",
                { class: "label" },
                vue.toDisplayString(item.label),
                1
                /* TEXT */
              ),
              vue.createElementVNode("view", { class: "bar" }, [
                vue.createElementVNode(
                  "view",
                  {
                    class: "bar-fill",
                    style: vue.normalizeStyle({ width: item.percent + "%" })
                  },
                  null,
                  4
                  /* STYLE */
                )
              ]),
              vue.createElementVNode(
                "view",
                { class: "percent" },
                vue.toDisplayString(item.percent) + "%",
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesVoteResult2 = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/vote/result-2.vue"]]);
  const _sfc_main$9 = {
    data() {
      return {
        results: [
          { label: "方案A", percent: 45 },
          { label: "方案B", percent: 30 },
          { label: "方案C", percent: 25 }
        ]
      };
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "投票结果（3选1）")
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.results, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "result",
              key: item.label
            }, [
              vue.createElementVNode(
                "view",
                { class: "label" },
                vue.toDisplayString(item.label),
                1
                /* TEXT */
              ),
              vue.createElementVNode("view", { class: "bar" }, [
                vue.createElementVNode(
                  "view",
                  {
                    class: "bar-fill",
                    style: vue.normalizeStyle({ width: item.percent + "%" })
                  },
                  null,
                  4
                  /* STYLE */
                )
              ]),
              vue.createElementVNode(
                "view",
                { class: "percent" },
                vue.toDisplayString(item.percent) + "%",
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesVoteResult3 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/vote/result-3.vue"]]);
  const _sfc_main$8 = {
    data() {
      return {
        topics: [
          { id: 1, title: "人事议题讨论", owner: "组织部", status: "待审议" },
          { id: 2, title: "经费预算调整", owner: "财务处", status: "进行中" }
        ],
        panels: ["同屏管理", "通知管理", "服务管理", "集中控制", "外部信号"],
        showModal: false,
        currentTopicId: null,
        statuses: ["待审议", "进行中", "已完成", "已撤回"],
        selectedStatus: ""
      };
    },
    methods: {
      openStatus(item) {
        this.currentTopicId = item.id;
        this.selectedStatus = item.status;
        this.showModal = true;
      },
      closeModal() {
        this.showModal = false;
      },
      saveStatus() {
        const target = this.topics.find((t) => t.id === this.currentTopicId);
        if (target) {
          target.status = this.selectedStatus;
        }
        this.showModal = false;
      }
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "会议管理"),
        vue.createElementVNode("text", { class: "tip" }, "议题与控制")
      ]),
      vue.createElementVNode("view", { class: "section" }, [
        vue.createElementVNode("view", { class: "section-title" }, "议题管理"),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.topics, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "topic",
              key: item.id,
              onClick: ($event) => $options.openStatus(item)
            }, [
              vue.createElementVNode("view", null, [
                vue.createElementVNode(
                  "view",
                  { class: "topic-title" },
                  vue.toDisplayString(item.title),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "view",
                  { class: "topic-meta" },
                  vue.toDisplayString(item.owner),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode(
                "view",
                { class: "topic-status" },
                vue.toDisplayString(item.status),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", { class: "section" }, [
        vue.createElementVNode("view", { class: "section-title" }, "其他管理"),
        vue.createElementVNode("view", { class: "grid" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.panels, (item) => {
              return vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  class: "card",
                  key: item
                },
                vue.toDisplayString(item),
                1
                /* TEXT */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ]),
      $data.showModal ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "modal-mask",
        onClick: _cache[2] || (_cache[2] = (...args) => $options.closeModal && $options.closeModal(...args))
      }, [
        vue.createElementVNode("view", {
          class: "modal-card",
          onClick: _cache[1] || (_cache[1] = vue.withModifiers(() => {
          }, ["stop"]))
        }, [
          vue.createElementVNode("view", { class: "modal-title" }, "议题状态"),
          vue.createElementVNode("view", { class: "modal-list" }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.statuses, (status) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  class: vue.normalizeClass(["modal-item", { active: status === $data.selectedStatus }]),
                  key: status,
                  onClick: ($event) => $data.selectedStatus = status
                }, vue.toDisplayString(status), 11, ["onClick"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          vue.createElementVNode("button", {
            class: "btn",
            onClick: _cache[0] || (_cache[0] = (...args) => $options.saveStatus && $options.saveStatus(...args))
          }, "保存")
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesManagementIndex = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/management/index.vue"]]);
  const _sfc_main$7 = {
    data() {
      return {
        shortcuts: [
          { title: "历史会议", path: "/pages/history/index" },
          { title: "通知消息", path: "/pages/notifications/index" },
          { title: "资料汇总", path: "/pages/summary/index" },
          { title: "会议统计", path: "/pages/statistics/index" },
          { title: "系统设置", path: "/pages/system/index" }
        ]
      };
    },
    methods: {
      go(path) {
        uni.navigateTo({ url: path });
      },
      goCheckin() {
        uni.navigateTo({ url: "/pages/checkin/index" });
      }
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "会议空间"),
        vue.createElementVNode("text", { class: "tip" }, "签到与资料汇总")
      ]),
      vue.createElementVNode("view", { class: "section" }, [
        vue.createElementVNode("view", { class: "section-title" }, "当前会议"),
        vue.createElementVNode("view", {
          class: "meeting",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.goCheckin && $options.goCheckin(...args))
        }, [
          vue.createElementVNode("view", { class: "meeting-title" }, "第十二次党委会议"),
          vue.createElementVNode("view", { class: "meeting-meta" }, "10:00 - 11:30 · 一号会议室")
        ])
      ]),
      vue.createElementVNode("view", { class: "section" }, [
        vue.createElementVNode("view", { class: "section-title" }, "快捷入口"),
        vue.createElementVNode("view", { class: "grid" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.shortcuts, (item) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "card",
                key: item.title,
                onClick: ($event) => $options.go(item.path)
              }, vue.toDisplayString(item.title), 9, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])
    ]);
  }
  const PagesSpaceIndex = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/space/index.vue"]]);
  const _sfc_main$6 = {
    data() {
      return {
        attendees: [
          { name: "张主任", dept: "党委办公室", status: "已签到", statusClass: "ok" },
          { name: "李委员", dept: "组织部", status: "未到", statusClass: "wait" },
          { name: "王委员", dept: "宣传部", status: "未到", statusClass: "wait" }
        ]
      };
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "会议签到"),
        vue.createElementVNode("text", { class: "tip" }, "当前会议签到情况")
      ]),
      vue.createElementVNode("view", { class: "list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.attendees, (person) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: person.name
            }, [
              vue.createElementVNode("view", null, [
                vue.createElementVNode(
                  "view",
                  { class: "name" },
                  vue.toDisplayString(person.name),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "view",
                  { class: "dept" },
                  vue.toDisplayString(person.dept),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["status", person.statusClass])
                },
                vue.toDisplayString(person.status),
                3
                /* TEXT, CLASS */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("button", { class: "btn" }, "一键签到")
    ]);
  }
  const PagesCheckinIndex = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/checkin/index.vue"]]);
  const _sfc_main$5 = {
    data() {
      return {
        meetings: [
          { title: "第十一次党委会议", time: "2025-12-15", room: "一号会议室" },
          { title: "第十次党委会议", time: "2025-11-10", room: "一号会议室" },
          { title: "年度总结会议", time: "2025-10-05", room: "报告厅" }
        ]
      };
    }
  };
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "历史会议"),
        vue.createElementVNode("text", { class: "tip" }, "会议记录查询")
      ]),
      vue.createElementVNode("view", { class: "list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.meetings, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: item.title
            }, [
              vue.createElementVNode(
                "view",
                { class: "item-title" },
                vue.toDisplayString(item.title),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "item-meta" },
                vue.toDisplayString(item.time) + " · " + vue.toDisplayString(item.room),
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesHistoryIndex = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/history/index.vue"]]);
  const _sfc_main$4 = {
    data() {
      return {
        files: [
          { name: "会议纪要", type: "PDF", size: "1.1MB", url: "/static/1.jpg" },
          { name: "会议照片", type: "图片", size: "2.4MB", url: "/static/1.jpg" },
          { name: "决议清单", type: "Word", size: "780KB", url: "/static/1.jpg" }
        ]
      };
    },
    methods: {
      openFile(file) {
        uni.previewImage({ urls: [file.url] });
      }
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "资料汇总"),
        vue.createElementVNode("text", { class: "tip" }, "会议材料汇总")
      ]),
      vue.createElementVNode("view", { class: "list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.files, (file) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: file.name,
              onClick: ($event) => $options.openFile(file)
            }, [
              vue.createElementVNode(
                "view",
                { class: "item-title" },
                vue.toDisplayString(file.name),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "item-meta" },
                vue.toDisplayString(file.type) + " · " + vue.toDisplayString(file.size),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesSummaryIndex = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/summary/index.vue"]]);
  const _sfc_main$3 = {
    data() {
      return {
        stats: [
          { label: "参会人数", value: "38" },
          { label: "议题数量", value: "12" },
          { label: "文件资料", value: "54" },
          { label: "投票次数", value: "4" }
        ]
      };
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "会议统计"),
        vue.createElementVNode("text", { class: "tip" }, "数据概览")
      ]),
      vue.createElementVNode("view", { class: "grid" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.stats, (stat) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "card",
              key: stat.label
            }, [
              vue.createElementVNode(
                "view",
                { class: "value" },
                vue.toDisplayString(stat.value),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "label" },
                vue.toDisplayString(stat.label),
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesStatisticsIndex = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/statistics/index.vue"]]);
  const _sfc_main$2 = {
    data() {
      return {
        settings: ["系统参数", "会议室管理", "权限管理", "更新检查", "关于系统"]
      };
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "系统设置"),
        vue.createElementVNode("text", { class: "tip" }, "基础配置与维护")
      ]),
      vue.createElementVNode("view", { class: "list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.settings, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: item
            }, [
              vue.createElementVNode(
                "view",
                { class: "item-title" },
                vue.toDisplayString(item),
                1
                /* TEXT */
              ),
              vue.createElementVNode("view", { class: "arrow" }, ">")
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesSystemIndex = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/system/index.vue"]]);
  const _sfc_main$1 = {
    data() {
      return {
        notices: [
          { title: "会议资料已更新", time: "09:20" },
          { title: "请提前10分钟入场", time: "08:50" },
          { title: "会议地点调整至一号厅", time: "昨日" }
        ]
      };
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "通知消息"),
        vue.createElementVNode("text", { class: "tip" }, "会议通知与公告")
      ]),
      vue.createElementVNode("view", { class: "list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.notices, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "item",
              key: item.title
            }, [
              vue.createElementVNode(
                "view",
                { class: "item-title" },
                vue.toDisplayString(item.title),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "view",
                { class: "item-meta" },
                vue.toDisplayString(item.time),
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesNotificationsIndex = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/pages/notifications/index.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/login-admin/index", PagesLoginAdminIndex);
  __definePage("pages/login-meeting/index", PagesLoginMeetingIndex);
  __definePage("pages/home/index", PagesHomeIndex);
  __definePage("pages/communication/index", PagesCommunicationIndex);
  __definePage("pages/service/index", PagesServiceIndex);
  __definePage("pages/agenda/index", PagesAgendaIndex);
  __definePage("pages/agenda-files/index", PagesAgendaFilesIndex);
  __definePage("pages/materials/index", PagesMaterialsIndex);
  __definePage("pages/attendees/index", PagesAttendeesIndex);
  __definePage("pages/vote/list", PagesVoteList);
  __definePage("pages/vote/detail-2", PagesVoteDetail2);
  __definePage("pages/vote/detail-3", PagesVoteDetail3);
  __definePage("pages/vote/detail-custom", PagesVoteDetailCustom);
  __definePage("pages/vote/result-2", PagesVoteResult2);
  __definePage("pages/vote/result-3", PagesVoteResult3);
  __definePage("pages/management/index", PagesManagementIndex);
  __definePage("pages/space/index", PagesSpaceIndex);
  __definePage("pages/checkin/index", PagesCheckinIndex);
  __definePage("pages/history/index", PagesHistoryIndex);
  __definePage("pages/summary/index", PagesSummaryIndex);
  __definePage("pages/statistics/index", PagesStatisticsIndex);
  __definePage("pages/system/index", PagesSystemIndex);
  __definePage("pages/notifications/index", PagesNotificationsIndex);
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const _sfc_main = {
    onLaunch: function() {
      plus.screen.lockOrientation("landscape-primary");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:8", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:11", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "F:/order/智能无纸化会议系统/ipms/ipms-app/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);

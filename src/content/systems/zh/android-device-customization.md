---
pageSlug: "android-device-customization"
lang: "zh"
title: "Android 与嵌入式设备定制"
subtitle: "手机、儿童电话手表与学习机 · 高中阶段"
summary: "Android 刷机实践：刷入 LineageOS、编写适配的 TWRP Recovery、Root、在小米 8 上刷写 Windows 的实验、已 Root 的小天才 Z6，以及被修改系统的小爱老师学习机。"
order: 2
updated: "2026-11-02"
glance: [{"k": "时期", "v": "高中阶段"}, {"k": "设备", "v": "Android 手机、小米 8、小天才 Z6 电话手表、小爱老师学习机"}, {"k": "结果", "v": "刷入 LineageOS 与自定义系统、编写适配的 TWRP；手机与小天才 Z6 已 Root；学习机系统已定制"}]
references: [{"label": "TWRP — Team Win Recovery Project（自定义 Recovery）", "url": "https://twrp.me"}, {"label": "LineageOS（Android 发行版）", "url": "https://lineageos.org"}, {"label": "Havoc-OS（Android 发行版）", "url": "https://havoc-os.com"}]
---

## 概述

高中阶段，我在 Android 刷机和底层系统定制上投入了不少实际动手时间：解锁 Bootloader、Root、编写和适配设备专属的 TWRP Recovery、刷入 LineageOS 等第三方 ROM，以及折腾两台嵌入式 Android 设备。这些实践都是在自己的硬件上完成的。

## 技术背景

- **Root** 指获得设备系统的管理员级权限，原厂固件通常会限制这一点。
- **TWRP** 是社区制作的自定义 Recovery 环境，用于刷写、管理和备份系统分区及镜像。
- **LineageOS** 和 **Havoc OS** 是社区维护的 Android 发行版。
- **小天才 Z6** 是儿童电话手表，**小爱老师**是学习机。两者运行基于 Android 的系统，带有厂商限制。

## 我的实践

- 完整掌握 Android 刷机流程，在多台设备上刷入 **LineageOS** 和 **Havoc OS** 等自定义系统。
- **编写并适配自定义 TWRP Recovery**，而非仅使用现成镜像。
- 给 Android 手机完成 Root 并配置自定义系统环境。
- 在小米 8 上做了刷写 Windows 的实验。
- **对小天才 Z6 儿童电话手表完成了 Root。**
- 修改并定制了**小爱老师**学习机的系统（含自定义 Recovery 与刷机）。

## 结果

- 成功刷入 LineageOS 及其他第三方系统，并在目标设备上运行自行适配的 TWRP Recovery。
- Android 手机与小天才 Z6 电话手表均完成 Root。
- 小爱老师学习机的系统完成定制修改。

## 我学到了什么

- 定制设备时，具体型号和软件版本有多重要。
- 要依靠相关项目（TWRP、LineageOS）的文档，而不是凭猜测。
- 要边做边记录设备、版本和步骤。

## 参考资料

本页用到的项目。

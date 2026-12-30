// 顶部导航（改装版）：原来侧栏里那一列页面入口搬到这里，横排在窗口顶上。
// 左边是品牌，中间是五个页面入口（带数量角标），右边是搜索和设置；Windows 上它放在标题条里，和窗口按钮同一行。
import { Album02Icon, AiBrain01Icon, Download04Icon, PuzzleIcon, RssIcon, Search01Icon, Settings02Icon } from "@hugeicons/core-free-icons";
import { useMemo } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { t } from "@/i18n";
import { shortcut } from "@/lib/os";
import { go, useRoute, type Page } from "@/lib/route";
import { useApp } from "@/lib/store";
import { CaptaeLogo, Icon, type HugeIcon } from "@/parts";
import { useSubsNew } from "@/pages/subs/store";
import { openDialog } from "./actions";

/** 界面里显示的软件名（改装版） */
export const APP_NAME = "ZK 全能下载";

export function TopNav({ className }: { className?: string }) {
  const { page } = useRoute();
  const jobs = useApp((s) => s.jobs);
  const libraryCount = useApp((s) => s.libraryCount);
  const libCat = useApp((s) => s.libCat);
  // 「下载」后面的数和下载页「进行中」页签一致：还没下完的都算
  const open = useMemo(() => Object.values(jobs).filter((j) => j.state !== "done").length, [jobs]);
  const subsNew = useSubsNew();
  const nav: [Page, HugeIcon, string, number | ""][] = [
    ["downloads", Download04Icon, t("下载§侧栏、顶栏里的页面名（Downloads）"), open || ""],
    ["library", Album02Icon, t("素材库"), libraryCount || ""],
    ["subs", RssIcon, t("订阅"), subsNew || ""],
    ["agent", AiBrain01Icon, t("AI 助手"), ""],
    ["extension", PuzzleIcon, t("浏览器插件"), ""],
  ];
  return (
    <nav className={className ? `cp-topnav ${className}` : "cp-topnav"} aria-label={t("页面")} data-tauri-drag-region>
      <button className="cp-topnav-brand" onClick={() => go("downloads")} aria-label={t("Captae，回到下载")} data-tauri-drag-region>
        <CaptaeLogo size={20} />
        <span data-tauri-drag-region>{APP_NAME}</span>
      </button>
      <div className="cp-topnav-items">
        {nav.map(([id, icon, label, count]) => (
          <button
            key={id}
            className="cp-topnav-item"
            aria-current={page === id && !(id === "library" && libCat) ? "page" : undefined}
            onClick={() => (id === "library" ? go("library", { cat: "" }) : go(id))}
          >
            <Icon icon={icon} size={15} />
            <span className="lbl">{label}</span>
            {count !== "" && <span className="count">{count}</span>}
          </button>
        ))}
      </div>
      <span className="cp-topnav-fill" data-tauri-drag-region />
      <span className="cp-topnav-end">
        <IconButton icon={Search01Icon} label={t("搜索素材 {key}", { key: shortcut("K") })} size="sm" onClick={() => go("library", { search: true })} />
        <IconButton icon={Settings02Icon} label={t("设置")} size="sm" onClick={() => openDialog("settings")} />
      </span>
    </nav>
  );
}

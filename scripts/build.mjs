import { readFileSync, writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'
import assert from 'node:assert/strict'

const file = path => new URL('../' + path, import.meta.url)
const read = path => readFileSync(file(path), 'utf8')
const { nott, rokkr, dagr } = JSON.parse(read('palette.json')).variants
const dark = nott.colors, day = dagr.colors
const keys = read('scripts/keys.txt').split('\n').filter(k => k && !k.startsWith('#'))
assert.equal(new Set(keys).size, 587)
assert.equal(keys.length, 587)

const rgb = hex => [...Buffer.from(hex.slice(1, 7), 'hex')]
function mix(front, back, opacity) {
  const bg = rgb(back)
  const bytes = rgb(front).map((v, i) => Math.round(v * opacity + bg[i] * (1 - opacity)))
  return '#' + Buffer.from(bytes).toString('hex')
}
const contrast = (a, b) => {
  const [low, high] = [a, b].map(luminance).sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}
// Rose for a mark with no text on it: Core where it holds 3:1 on the ground, else the Rose accent.
const markOn = (c, ground) => contrast(c.core, ground) >= 3 ? c.core : c.rose
const flatten = (fg, bg) => fg.length === 9 ? mix(fg, bg, parseInt(fg.slice(7), 16) / 255) : fg

// Names on a selected message sit on Selection. A name that misses 4.5:1 there is lifted with
// Foreground in steps of 10%, a palette colour at some opacity, as everywhere else.
function lifted(names, ground) {
  const lift = colour => {
    for (let step = 0; step <= 10; step++) {
      const lighter = step ? mix(names.fg, colour, step / 10) : colour
      if (contrast(lighter, ground) >= 4.5) return lighter
    }
    return names.fg
  }
  return Object.fromEntries(Object.entries(names).map(([k, v]) => [k, /^#[\da-f]{6}$/i.test(v) ? lift(v) : v]))
}

function theme(variant) {
  const c = variant.colors, light = variant === dagr
  // Surfaces Telegram keeps dark in every theme (media viewer, calls) take the dark variant's own
  // colours, and Nótt's under Dagr.
  const dark = light ? nott.colors : c
  const white = day.base, fill = c['core-fill']
  const field = light ? c.night : c.raised
  // Rose as text: Core where it holds 4.5:1 on Base (Nótt), else the Rose accent (Rökkr).
  const accent = light ? fill : contrast(c.core, c.base) >= 4.5 ? c.core : c.rose
  const pressed = mix(dark.night, fill, 0.1)
  // The muted count is white, so its fill is the first grey that holds white at 4.5:1.
  const badge = light ? c.comment : [mix(c.comment, c.base, 0.78), c.muted].find(f => contrast(white, f) >= 4.5)
  const selected = mix(c.base, c.selection, 0.16)
  // Marks on the violet of the active chat and of your own messages.
  const check = light ? fill : markOn(c, c.selection)
  const link = light ? variant.ansi[12] : c.blue
  const code = light ? variant.ansi[14] : c.cyan
  const selectedDanger = light ? mix(c.fg, variant.ansi[9], 0.04) : c.danger
  const hoverDanger = light ? mix(c.fg, c.danger, 0.04) : c.danger
  const names = light ? {
    red: selectedDanger, emerald: dagr.ansi[10], orange: c.orange,
    blue: link, violet: c.violet, bright: link, cyan: code,
  } : lifted({ ...c, bright: variant.ansi[12] }, c.selection)

  // Strings without a hash refer to earlier entries in the Desktop palette.
  return {
    windowBg: c.base,
    windowFg: c.fg,
    windowBgOver: c.raised,
    windowBgRipple: c.line,
    windowFgOver: 'windowFg',
    windowSubTextFg: c.fg2,
    windowSubTextFgOver: c.fg2,
    windowBoldFg: c.fg,
    windowBoldFgOver: c.fg,
    windowBgActive: fill,
    windowFgActive: white,
    windowActiveTextFg: accent,
    windowShadowFg: c.night + '10',
    windowShadowFgFallback: c.line,
    shadowFg: c.night + '10',
    slideFadeOutBg: dark.night + '3c',
    slideFadeOutShadowFg: 'windowShadowFg',
    imageBg: dark.night,
    imageBgTransparent: dark.base,
    activeButtonBg: 'windowBgActive',
    activeButtonBgOver: fill,
    activeButtonBgRipple: pressed,
    activeButtonFg: 'windowFgActive',
    activeButtonFgOver: 'activeButtonFg',
    activeButtonSecondaryFg: white,
    activeButtonSecondaryFgOver: 'activeButtonSecondaryFg',
    activeLineFg: c.focus,
    activeLineFgError: c.danger,
    lightButtonBg: 'windowBg',
    lightButtonBgOver: c.raised,
    lightButtonBgRipple: c.line,
    lightButtonFg: 'windowActiveTextFg',
    lightButtonFgOver: light ? mix(c.fg, fill, 0.04) : accent,
    attentionButtonFg: c['danger-text'],
    attentionButtonFgOver: hoverDanger,
    attentionButtonBgOver: c.raised,
    attentionButtonBgRipple: c.line,
    menuBg: 'windowBg',
    menuBgOver: 'windowBgOver',
    menuBgRipple: 'windowBgRipple',
    menuIconFg: c.comment,
    menuIconFgOver: c.fg2,
    menuSubmenuArrowFg: c.comment,
    menuFgDisabled: c.fg2,
    menuSeparatorFg: c.line,
    scrollBarBg: c.comment + '53',
    scrollBarBgOver: c.comment + '7a',
    scrollBg: c.comment + '1a',
    scrollBgOver: c.comment + '2c',
    smallCloseIconFg: c.comment,
    smallCloseIconFgOver: c.fg2,
    radialFg: dark.fg,
    radialBg: dark.night + 'aa',
    placeholderFg: 'windowSubTextFg',
    placeholderFgActive: c.fg2,
    inputBorderFg: c.line,
    filterInputBorderFg: c.focus,
    filterInputActiveBg: field,
    filterInputInactiveBg: field,
    checkboxFg: c.comment,
    botKbBg: 'menuBgOver',
    botKbDownBg: 'menuBgRipple',
    botKbColor: 'windowBoldFgOver',
    botKbPrimaryBg: fill,
    botKbDangerBg: day['danger'],
    botKbSuccessBg: day['success-text'],
    botKbInlinePrimaryBg: fill,
    botKbInlineDangerBg: day['danger'],
    botKbInlineSuccessBg: day['success-text'],
    sliderBgInactive: c.comment,
    sliderBgActive: c.core,
    tooltipBg: c.raised,
    tooltipFg: c.fg2,
    tooltipBorderFg: c.raised,
    titleShadow: c.night + '00',
    titleBg: c.base,
    titleBgActive: 'titleBg',
    titleButtonBg: 'titleBg',
    titleButtonFg: c.comment,
    titleButtonBgOver: c.raised,
    titleButtonFgOver: c.fg2,
    titleButtonBgActive: 'titleButtonBg',
    titleButtonFgActive: 'titleButtonFg',
    titleButtonBgActiveOver: 'titleButtonBgOver',
    titleButtonFgActiveOver: 'titleButtonFgOver',
    titleButtonCloseBg: 'titleButtonBg',
    titleButtonCloseFg: 'titleButtonFg',
    titleButtonCloseBgOver: day['danger'],
    titleButtonCloseFgOver: white,
    titleButtonCloseBgActive: 'titleButtonCloseBg',
    titleButtonCloseFgActive: 'titleButtonCloseFg',
    titleButtonCloseBgActiveOver: 'titleButtonCloseBgOver',
    titleButtonCloseFgActiveOver: 'titleButtonCloseFgOver',
    titleFg: c.fg2,
    titleFgActive: c.fg,
    trayCounterBg: fill,
    trayCounterBgMute: badge,
    trayCounterFg: white,
    trayCounterBgMacInvert: fill,
    trayCounterFgMacInvert: white,
    layerBg: dark.night + '7f',
    cancelIconFg: 'menuIconFg',
    cancelIconFgOver: 'menuIconFgOver',
    boxBg: 'windowBg',
    boxTextFg: 'windowFg',
    boxTextFgGood: c['success-text'],
    secretChatFg: c['success-text'],
    boxTextFgError: c['danger-text'],
    boxTitleFg: c.fg,
    boxSearchBg: field,
    boxTitleAdditionalFg: c.fg2,
    boxTitleCloseFg: 'cancelIconFg',
    boxTitleCloseFgOver: 'cancelIconFgOver',
    boxDividerBg: c.night,
    boxDividerFg: 'windowShadowFg',
    paymentsTipActive: c['success-text'],
    membersAboutLimitFg: 'windowSubTextFgOver',
    contactsBg: 'windowBg',
    contactsBgOver: 'windowBgOver',
    contactsNameFg: 'boxTextFg',
    contactsStatusFg: 'windowSubTextFg',
    contactsStatusFgOver: 'windowSubTextFgOver',
    contactsStatusFgOnline: c.fg2,
    photoCropFadeBg: 'layerBg',
    photoCropPointFg: dark.fg + '7f',
    callArrowFg: c.success,
    callArrowMissedFg: c.danger,
    introBg: 'windowBg',
    introTitleFg: 'windowBoldFg',
    introDescriptionFg: 'windowSubTextFg',
    introCoverTopBg: dark.selection,
    introCoverBottomBg: dark.selection,
    introCoverIconsFg: dark.fg,
    introCoverPlaneTrace: dark.fg + '69',
    introCoverPlaneInner: dark.fg2,
    introCoverPlaneOuter: dark.fg2,
    introCoverPlaneTop: dark.fg,
    dialogsMenuIconFg: 'menuIconFg',
    dialogsMenuIconFgOver: 'menuIconFgOver',
    dialogsBg: 'windowBg',
    dialogsNameFg: 'windowBoldFg',
    dialogsChatIconFg: 'dialogsNameFg',
    dialogsDateFg: 'windowSubTextFg',
    dialogsTextFg: 'windowSubTextFg',
    dialogsTextFgService: c.fg2,
    dialogsDraftFg: c['danger-text'],
    dialogsVerifiedIconBg: 'windowBgActive',
    dialogsVerifiedIconFg: 'windowFgActive',
    dialogsSendingIconFg: c.comment,
    dialogsSentIconFg: c.core,
    dialogsUnreadBg: 'windowBgActive',
    dialogsUnreadBgMuted: badge,
    dialogsUnreadFg: 'windowFgActive',
    dialogsArchiveFg: c.fg2,
    dialogsOnlineBadgeFg: c.success,
    dialogsScamFg: 'dialogsDraftFg',
    dialogsBgOver: 'windowBgOver',
    dialogsNameFgOver: 'windowBoldFgOver',
    dialogsChatIconFgOver: 'dialogsNameFgOver',
    dialogsDateFgOver: 'windowSubTextFgOver',
    dialogsTextFgOver: 'windowSubTextFgOver',
    dialogsTextFgServiceOver: 'dialogsTextFgService',
    dialogsDraftFgOver: hoverDanger,
    dialogsVerifiedIconBgOver: 'dialogsVerifiedIconBg',
    dialogsVerifiedIconFgOver: 'dialogsVerifiedIconFg',
    dialogsSendingIconFgOver: 'dialogsSendingIconFg',
    dialogsSentIconFgOver: c.core,
    dialogsUnreadBgOver: 'dialogsUnreadBg',
    dialogsUnreadBgMutedOver: 'dialogsUnreadBgMuted',
    dialogsUnreadFgOver: 'dialogsUnreadFg',
    dialogsArchiveFgOver: c.fg2,
    dialogsScamFgOver: 'dialogsDraftFgOver',
    dialogsBgActive: c.selection,
    dialogsNameFgActive: c.fg,
    dialogsChatIconFgActive: 'dialogsNameFgActive',
    dialogsDateFgActive: c.fg2,
    dialogsTextFgActive: c.fg2,
    dialogsTextFgServiceActive: 'dialogsTextFgActive',
    dialogsDraftFgActive: selectedDanger,
    dialogsVerifiedIconBgActive: fill,
    dialogsVerifiedIconFgActive: white,
    dialogsSendingIconFgActive: c.fg2,
    dialogsSentIconFgActive: check,
    dialogsUnreadBgActive: 'dialogsUnreadBg',
    dialogsUnreadBgMutedActive: 'dialogsUnreadBgMuted',
    dialogsUnreadFgActive: 'dialogsUnreadFg',
    dialogsOnlineBadgeFgActive: c['success-text'],
    dialogsScamFgActive: 'dialogsDraftFgActive',
    dialogsRippleBg: 'windowBgRipple',
    dialogsRippleBgActive: selected,
    searchedBarBg: 'windowBgOver',
    searchedBarFg: 'windowSubTextFgOver',
    searchedTextMatchBg: c.selection,
    searchedTextMatchFg: c.fg,
    searchedTextCurrentMatchBg: c.warning,
    searchedTextCurrentMatchFg: day.fg,
    topBarBg: 'windowBg',
    emojiPanBg: 'windowBg',
    emojiPanCategories: c.raised,
    emojiPanHeaderFg: 'windowSubTextFg',
    emojiPanHeaderBg: c.base + 'f2',
    emojiIconFg: c.comment,
    emojiSubIconFgActive: c.core,
    stickerPanDeleteBg: dark.base,
    stickerPanDeleteFg: dark.fg,
    stickerPreviewBg: c.base + 'b0',
    stickerPanPremium1: day['violet'],
    stickerPanPremium2: day['violet'],
    historyTextInFg: 'windowFg',
    historyTextInFgSelected: 'historyTextInFg',
    historyTextOutFg: 'windowFg',
    historyTextOutFgSelected: 'historyTextOutFg',
    historyLinkInFg: c.blue,
    historyLinkInFgSelected: link,
    historyLinkOutFg: link,
    historyLinkOutFgSelected: 'historyLinkOutFg',
    historyFileNameInFg: 'historyTextInFg',
    historyFileNameInFgSelected: 'historyFileNameInFg',
    historyFileNameOutFg: 'historyTextOutFg',
    historyFileNameOutFgSelected: 'historyFileNameOutFg',
    historyOutIconFg: c.fg2,
    historyOutIconFgSelected: c.fg2,
    historyIconFgInverted: dark.fg,
    historySendingOutIconFg: c.fg2,
    historySendingInIconFg: c.fg2,
    historySendingInvertedIconFg: dark.fg + 'c8',
    historyCallArrowInFg: c.success,
    historyCallArrowInFgSelected: c['success-text'],
    historyCallArrowMissedInFg: 'callArrowMissedFg',
    historyCallArrowMissedInFgSelected: 'callArrowMissedFg',
    historyCallArrowOutFg: c['success-text'],
    historyCallArrowOutFgSelected: 'historyCallArrowInFgSelected',
    historyUnreadBarBg: c.base,
    historyUnreadBarBorder: 'shadowFg',
    historyUnreadBarFg: c.fg2,
    historyForwardChooseBg: dark.night + 'aa',
    historyForwardChooseFg: dark.fg,
    historyPeer1NameFg: c.red,
    historyPeer1NameFgSelected: names.red,
    historyPeer1UserpicBg: day['red'],
    historyPeer2NameFg: c.emerald,
    historyPeer2NameFgSelected: names.emerald,
    historyPeer2UserpicBg: day['emerald'],
    historyPeer3NameFg: c.orange,
    historyPeer3NameFgSelected: names.orange,
    historyPeer3UserpicBg: day['orange'],
    historyPeer4NameFg: c.blue,
    historyPeer4NameFgSelected: names.blue,
    historyPeer4UserpicBg: day['blue'],
    historyPeer5NameFg: c.violet,
    historyPeer5NameFgSelected: names.violet,
    historyPeer5UserpicBg: day['violet'],
    historyPeer6NameFg: variant.ansi[12],
    historyPeer6NameFgSelected: names.bright,
    historyPeer6UserpicBg: dagr.ansi[12],
    historyPeer7NameFg: c.cyan,
    historyPeer7NameFgSelected: names.cyan,
    historyPeer7UserpicBg: day['cyan'],
    historyPeer8NameFg: c.orange,
    historyPeer8NameFgSelected: names.orange,
    historyPeer8UserpicBg: day['orange'],
    historyPeerUserpicFg: white,
    historyPeerSavedMessagesBg: 'historyPeer4UserpicBg',
    historyPeerArchiveUserpicBg: day.comment,
    historyPeer1UserpicBg2: day['red'],
    historyPeer2UserpicBg2: day['emerald'],
    historyPeer3UserpicBg2: day['orange'],
    historyPeer4UserpicBg2: day['blue'],
    historyPeer5UserpicBg2: day['violet'],
    historyPeer6UserpicBg2: dagr.ansi[12],
    historyPeer7UserpicBg2: day['cyan'],
    historyPeer8UserpicBg2: day['orange'],
    historyPeerSavedMessagesBg2: 'historyPeer4UserpicBg2',
    settingsIconBg1: day['red'],
    settingsIconBg2: day['emerald'],
    settingsIconBg3: day['orange'],
    settingsIconBg4: day['blue'],
    settingsIconBg5: day['violet'],
    settingsIconBg6: dagr.ansi[12],
    settingsIconBg8: day['orange'],
    settingsIconBgArchive: day['comment'],
    settingsIconFg: dark.fg,
    historyScrollBarBg: c.comment + '7a',
    historyScrollBarBgOver: c.comment + 'bc',
    historyScrollBg: c.comment + '4c',
    historyScrollBgOver: c.comment + '6b',
    msgInBg: 'windowBg',
    msgInBgSelected: c.selection,
    msgOutBg: c.selection,
    msgOutBgSelected: selected,
    msgSelectOverlay: c.selection + '4c',
    msgStickerOverlay: c.selection + '7f',
    msgInServiceFg: c.blue,
    msgInServiceFgSelected: link,
    msgOutServiceFg: link,
    msgOutServiceFgSelected: link,
    msgInShadow: c.night + '00',
    msgInShadowSelected: c.night + '00',
    msgOutShadow: c.night + '00',
    msgOutShadowSelected: c.night + '00',
    msgInDateFg: c.fg2,
    msgInDateFgSelected: c.fg2,
    msgOutDateFg: c.fg2,
    msgOutDateFgSelected: c.fg2,
    msgServiceFg: c.fg2,
    msgServiceBg: c.base,
    msgServiceBgSelected: c.selection,
    msgInReplyBarColor: c.blue,
    msgInReplyBarSelColor: link,
    msgOutReplyBarColor: link,
    msgOutReplyBarSelColor: link,
    msgImgReplyBarColor: 'msgServiceFg',
    msgInMonoFg: c.cyan,
    msgOutMonoFg: code,
    msgInMonoFgSelected: code,
    msgOutMonoFgSelected: 'msgOutMonoFg',
    msgDateImgFg: dark.fg2,
    msgDateImgBg: dark.base,
    msgDateImgBgOver: dark.base,
    msgDateImgBgSelected: dark.selection,
    msgFileThumbLinkInFg: c.blue,
    msgFileThumbLinkInFgSelected: link,
    msgFileThumbLinkOutFg: link,
    msgFileThumbLinkOutFgSelected: link,
    msgFileInBg: c.core,
    msgFileInBgOver: c.core,
    msgFileInBgSelected: check,
    msgFileOutBg: check,
    msgFileOutBgSelected: check,
    msgFile1Bg: day['blue'],
    msgFile1BgDark: day['blue'],
    msgFile1BgOver: day['blue'],
    msgFile1BgSelected: day['blue'],
    msgFile2Bg: day['emerald'],
    msgFile2BgDark: day['emerald'],
    msgFile2BgOver: day['emerald'],
    msgFile2BgSelected: day['emerald'],
    msgFile3Bg: day['red'],
    msgFile3BgDark: day['red'],
    msgFile3BgOver: day['red'],
    msgFile3BgSelected: day['red'],
    msgFile4Bg: day['orange'],
    msgFile4BgDark: day['orange'],
    msgFile4BgOver: day['orange'],
    msgFile4BgSelected: day['orange'],
    historyFileInIconFg: 'msgInBg',
    historyFileInIconFgSelected: light ? white : c.base,
    historyFileInRadialFg: 'historyFileInIconFg',
    historyFileInRadialFgSelected: 'historyFileInIconFgSelected',
    historyFileOutIconFg: light ? white : c.base,
    historyFileOutIconFgSelected: light ? white : c.base,
    historyFileOutRadialFg: 'historyFileOutIconFg',
    historyFileOutRadialFgSelected: 'historyFileOutIconFgSelected',
    historyFileThumbIconFg: dark.fg,
    historyFileThumbIconFgSelected: dark.fg,
    historyFileThumbRadialFg: 'historyFileThumbIconFg',
    historyFileThumbRadialFgSelected: 'historyFileThumbIconFgSelected',
    historyVideoMessageProgressFg: 'historyFileThumbIconFg',
    msgWaveformInActive: c.core,
    msgWaveformInActiveSelected: check,
    msgWaveformInInactive: c.comment,
    msgWaveformInInactiveSelected: c.comment,
    msgWaveformOutActive: check,
    msgWaveformOutActiveSelected: check,
    msgWaveformOutInactive: c.comment,
    msgWaveformOutInactiveSelected: c.comment,
    msgBotKbOverBgAdd: c.fg + '08',
    msgBotKbIconFg: 'msgServiceFg',
    msgBotKbRippleBg: c.fg + '10',
    mediaInFg: 'msgInDateFg',
    mediaInFgSelected: 'msgInDateFgSelected',
    mediaOutFg: 'msgOutDateFg',
    mediaOutFgSelected: 'msgOutDateFgSelected',
    youtubePlayIconBg: fill,
    youtubePlayIconFg: 'windowFgActive',
    videoPlayIconBg: dark.night + '7f',
    videoPlayIconFg: dark.fg,
    toastBg: dark.base + 'e5',
    toastFg: dark.fg,
    historyToDownBg: 'windowBg',
    historyToDownBgOver: 'windowBgOver',
    historyToDownBgRipple: 'windowBgRipple',
    historyToDownFg: 'menuIconFg',
    historyToDownFgOver: 'menuIconFgOver',
    historyToDownShadow: c.night + '10',
    historyComposeAreaBg: 'msgInBg',
    historyComposeAreaFg: 'historyTextInFg',
    historyComposeAreaFgService: 'msgInDateFg',
    historyComposeIconFg: 'menuIconFg',
    historyComposeIconFgOver: 'menuIconFgOver',
    historySendIconFg: fill,
    historySendIconFgOver: fill,
    historyPinnedBg: 'historyComposeAreaBg',
    historyReplyBg: 'historyComposeAreaBg',
    historyReplyIconFg: c.core,
    historyReplyCancelFg: 'cancelIconFg',
    historyReplyCancelFgOver: 'cancelIconFgOver',
    historyComposeButtonBg: 'historyComposeAreaBg',
    historyComposeButtonBgOver: 'windowBgOver',
    historyComposeButtonBgRipple: 'windowBgRipple',
    mapPointDrop: fill,
    mapPointDot: white,
    overviewCheckBg: dark.night + '40',
    overviewCheckBgActive: 'windowBgActive',
    overviewCheckBorder: 'windowBg',
    overviewCheckFgActive: white,
    overviewPhotoSelectOverlay: c.selection + '33',
    profileStatusFgOver: c.fg2,
    profileVerifiedCheckBg: 'windowBgActive',
    profileVerifiedCheckFg: 'windowFgActive',
    profileAdminStartFg: accent,
    notificationsBoxMonitorFg: 'windowFg',
    notificationsBoxScreenBg: dark.selection,
    notificationSampleUserpicFg: markOn(dark, dark.selection),
    notificationSampleCloseFg: dark.fg2,
    notificationSampleTextFg: dark.fg2,
    notificationSampleNameFg: dark.fg,
    mainMenuBg: 'windowBg',
    mainMenuCoverBg: dark.selection,
    mainMenuCloudFg: 'activeButtonFg',
    mainMenuCloudBg: fill,
    mediaPlayerBg: 'windowBg',
    mediaPlayerActiveFg: c.core,
    mediaPlayerInactiveFg: 'sliderBgInactive',
    mediaPlayerDisabledFg: c.comment,
    mediaviewFileBg: dark.base,
    mediaviewFileNameFg: dark.fg,
    mediaviewFileSizeFg: dark.fg2,
    mediaviewFileRedCornerFg: dark.danger,
    mediaviewFileYellowCornerFg: dark.warning,
    mediaviewFileGreenCornerFg: dark.success,
    mediaviewFileBlueCornerFg: dark.blue,
    mediaviewFileExtFg: dark.fg,
    mediaviewMenuBg: dark.base,
    mediaviewMenuBgOver: dark.raised,
    mediaviewMenuBgRipple: dark.line,
    mediaviewMenuFg: dark.fg,
    mediaviewBg: dark.base + 'eb',
    mediaviewVideoBg: 'imageBg',
    mediaviewControlBg: dark.night + '3c',
    mediaviewControlFg: dark.fg,
    mediaviewCaptionBg: dark.night + '80',
    mediaviewCaptionFg: 'mediaviewControlFg',
    mediaviewTextLinkFg: dark.blue,
    mediaviewSaveMsgBg: 'toastBg',
    mediaviewSaveMsgFg: 'toastFg',
    mediaviewPlaybackActive: dark.fg2,
    mediaviewPlaybackInactive: dark.comment,
    mediaviewPlaybackActiveOver: dark.fg,
    mediaviewPlaybackInactiveOver: dark.comment,
    mediaviewPlaybackProgressFg: dark.fg + 'c7',
    mediaviewPlaybackIconFg: 'mediaviewPlaybackActive',
    mediaviewPlaybackIconFgOver: 'mediaviewPlaybackActiveOver',
    mediaviewPlaybackIconRipple: dark.fg + '14',
    mediaviewPipControlsFg: dark.fg + 'd9',
    mediaviewPipControlsFgOver: dark.fg,
    mediaviewPipPlaybackActive: dark.fg + 'da',
    mediaviewPipPlaybackInactive: dark.fg + '26',
    mediaviewTransparentBg: dark.night,
    mediaviewTransparentFg: dark.base,
    notificationBg: 'windowBg',
    callBg: dark.base + 'f2',
    callBgOpaque: dark.base,
    callBgButton: dark.base + '7f',
    callNameFg: dark.fg,
    callStatusFg: dark.fg2,
    callIconBg: dark.fg + '1f',
    callIconFg: dark.fg,
    callIconBgActive: dark.fg + 'e5',
    callIconFgActive: dark.base,
    callIconActiveRipple: dark.fg2,
    callAnswerBg: day['success'],
    callAnswerRipple: day['success-text'],
    callAnswerBgOuter: day['success'] + '26',
    callHangupBg: day['danger'],
    callHangupRipple: day['red'],
    callMuteRipple: dark.fg + '12',
    groupCallBg: dark.night,
    groupCallActiveFg: dark.blue,
    groupCallMembersBg: dark.base,
    groupCallMembersBgOver: dark.raised,
    groupCallMembersBgRipple: dark.line,
    groupCallMembersFg: dark.fg,
    groupCallMemberActiveIcon: dark.success,
    groupCallMemberActiveStatus: dark.success,
    groupCallMemberInactiveIcon: dark.comment,
    groupCallMemberInactiveStatus: dark.blue,
    groupCallMemberMutedIcon: dark.danger,
    groupCallMemberNotJoinedStatus: dark.fg2,
    groupCallIconFg: dark.fg,
    groupCallLive1: day['success-text'],
    groupCallLive2: day['success-text'],
    groupCallMuted1: dark.selection,
    groupCallMuted2: dark.selection,
    groupCallForceMutedBar1: dark.selection,
    groupCallForceMutedBar2: dark.selection,
    groupCallForceMutedBar3: dark.selection,
    groupCallForceMuted1: dark.selection,
    groupCallForceMuted2: dark.selection,
    groupCallForceMuted3: dark.selection,
    groupCallMenuBg: dark.base,
    groupCallMenuBgOver: dark.raised,
    groupCallMenuBgRipple: dark.line,
    groupCallLeaveBg: day['danger'] + '7f',
    groupCallLeaveBgRipple: day['danger'] + '9e',
    groupCallVideoTextFg: dark.fg + 'e0',
    groupCallVideoSubTextFg: dark.fg + 'c0',
    callBarBg: dark.selection,
    callBarMuteRipple: dark.line,
    callBarBgMuted: dark.line,
    callBarFg: dark.fg,
    importantTooltipBg: 'toastBg',
    importantTooltipFg: 'toastFg',
    importantTooltipFgLink: 'mediaviewTextLinkFg',
    outdatedFg: white,
    outdateSoonBg: day['warning-text'],
    outdatedBg: day['danger'],
    spellUnderline: c.danger + '88',
    walletTitleBg: dark.night,
    walletTitleBgActive: 'walletTitleBg',
    walletTitleButtonBg: 'walletTitleBg',
    walletTitleButtonFg: dark.comment,
    walletTitleButtonBgOver: dark.raised,
    walletTitleButtonFgOver: dark.fg2,
    walletTitleButtonBgActive: 'walletTitleButtonBg',
    walletTitleButtonFgActive: 'walletTitleButtonFg',
    walletTitleButtonBgActiveOver: 'walletTitleButtonBgOver',
    walletTitleButtonFgActiveOver: 'walletTitleButtonFgOver',
    walletTitleButtonCloseBg: 'walletTitleButtonBg',
    walletTitleButtonCloseFg: 'walletTitleButtonFg',
    walletTitleButtonCloseBgOver: 'titleButtonCloseBgOver',
    walletTitleButtonCloseFgOver: 'titleButtonCloseFgOver',
    walletTitleButtonCloseBgActive: 'walletTitleButtonCloseBg',
    walletTitleButtonCloseFgActive: 'walletTitleButtonCloseFg',
    walletTitleButtonCloseBgActiveOver: 'walletTitleButtonCloseBgOver',
    walletTitleButtonCloseFgActiveOver: 'walletTitleButtonCloseFgOver',
    walletTopBg: dark.base,
    walletBalanceFg: dark.fg,
    walletSubBalanceFg: dark.fg2,
    walletTopLabelFg: dark.fg2,
    walletTopIconFg: 'walletTopLabelFg',
    walletTopIconRipple: dark.fg + '12',
    sideBarBg: c.base,
    sideBarBgActive: c.selection,
    sideBarBgRipple: c.line,
    sideBarTextFg: c.fg2,
    sideBarTextFgActive: c.fg,
    sideBarIconFg: c.comment,
    sideBarIconFgActive: check,
    sideBarBadgeBg: fill,
    sideBarBadgeBgActive: 'sideBarBadgeBg',
    sideBarBadgeBgMuted: badge,
    sideBarBadgeBgMutedActive: 'sideBarBadgeBgMuted',
    sideBarBadgeFg: white,
    songCoverOverlayFg: dark.night + '66',
    photoEditorItemBaseHandleFg: c.focus,
    premiumButtonBg1: fill,
    premiumButtonBg2: fill,
    premiumButtonBg3: fill,
    premiumButtonFg: white,
    premiumIconBg1: day['violet'],
    premiumIconBg2: day['violet'],
    premiumIconBg3: day['violet'],
    statisticsChartInactive: c.line + '99',
    statisticsChartActive: c.comment + 'd8',
    statisticsChartLineBlue: c.blue,
    statisticsChartLineGreen: c.emerald,
    statisticsChartLineRed: c.red,
    statisticsChartLineGolden: c.yellow,
    statisticsChartLineLightblue: variant.ansi[12],
    statisticsChartLineLightgreen: c.success,
    statisticsChartLineOrange: c.orange,
    statisticsChartLineIndigo: c.violet,
    statisticsChartLinePurple: c.rose,
    statisticsChartLineCyan: c.cyan,
    creditsBg1: c.warning,
    creditsBg2: c.warning,
    creditsBg3: c.warning,
    creditsFg: c['warning-text'],
    creditsStroke: c['warning-text'],
    currencyFg: c.blue,
    rankAdminFg: c['success-text'],
    rankOwnerFg: c.violet,
    rankUserFg: 'windowSubTextFg',
    dialogsMentionIconFg: c.blue,
    dialogsReactionIconFg: c.core,
    dialogsPollIconFg: c.violet,
  }
}

function scheme(values) {
  assert.deepEqual(Object.keys(values).sort(), [...keys].sort())
  return keys.map(k => k + ': ' + values[k] + ';\n').join('')
}

function parse(content) {
  assert(Buffer.byteLength(content) <= 1024 * 1024)
  const resolved = Object.create(null)
  for (const line of content.trimEnd().split('\n')) {
    const match = /^(\w+): (#[\da-f]{6}(?:[\da-f]{2})?|\w+);$/i.exec(line)
    assert(match, line)
    const [, key, value] = match
    assert(!Object.hasOwn(resolved, key), line)
    resolved[key] = value.startsWith('#') ? value : resolved[value]
    assert(resolved[key], 'Unresolved reference ' + line)
  }
  assert.deepEqual(Object.keys(resolved), keys)
  return resolved
}

function crc32(data) {
  let crc = -1
  for (const byte of data) {
    crc ^= byte
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0)
  }
  return (~crc) >>> 0
}

function tile(night) {
  const uint = n => {
    const b = Buffer.alloc(4)
    b.writeUInt32BE(n)
    return b
  }
  function chunk(type, data) {
    const body = Buffer.concat([Buffer.from(type), data])
    return Buffer.concat([uint(data.length), body, uint(crc32(body))])
  }
  const header = Buffer.concat([uint(16), uint(16), Buffer.from([8, 2, 0, 0, 0])])
  const row = Buffer.from([0, ...Array(16).fill(rgb(night)).flat()])
  const pixels = Buffer.concat(Array(16).fill(row))
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', header),
    chunk('IDAT', deflateSync(pixels, { level: 0 })), chunk('IEND', Buffer.alloc(0)),
  ])
}

// Stored ZIP entries, with a fixed DOS date of 1980-01-01.
function archive(entries) {
  const local = [], directory = []
  let offset = 0
  for (const [path, data] of Object.entries(entries)) {
    const name = Buffer.from(path)
    const header = Buffer.alloc(30)
    header.writeUInt32LE(0x04034b50)
    header.writeUInt16LE(20, 4)
    header.writeUInt16LE(33, 12)
    header.writeUInt32LE(crc32(data), 14)
    header.writeUInt32LE(data.length, 18)
    header.writeUInt32LE(data.length, 22)
    header.writeUInt16LE(name.length, 26)
    local.push(header, name, data)
    const record = Buffer.alloc(46)
    record.writeUInt32LE(0x02014b50)
    record.writeUInt16LE(20, 4)
    header.copy(record, 6, 4)
    record.writeUInt32LE(offset, 42)
    directory.push(record, name)
    offset += header.length + name.length + data.length
  }
  const central = Buffer.concat(directory)
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50)
  end.writeUInt16LE(directory.length / 2, 8)
  end.writeUInt16LE(directory.length / 2, 10)
  end.writeUInt32LE(central.length, 12)
  end.writeUInt32LE(offset, 16)
  return Buffer.concat([...local, central, end])
}

function luminance(hex) {
  const [r, g, b] = rgb(hex).map(byte => {
    const x = byte / 255
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const rows = new Map()
const failures = []
function checks(variant, k) {
  function pair(bg, texts, icons = '', under = 'windowBg') {
    const surface = flatten(k[bg], k[under])
    for (const [list, min] of [[texts, 4.5], [icons, 3]]) {
      for (const key of list.split(' ').filter(Boolean)) {
        assert(k[key], key)
        const [low, high] = [surface, flatten(k[key], surface)].map(luminance).sort((a,b) => a-b)
        const ratio = (high + 0.05) / (low + 0.05)
        const label = key + ' on ' + bg
        const reason = exceptions[variant.name]?.[label]
        const result = ratio.toFixed(2) + (reason ? ' (' + reason + ')' : '')
        if (ratio < min || reason) {
          const message = variant.name + ' ' + label + ' ' + result
          if (reason) console.log('Exception', message)
          else failures.push(message)
        }
        if (!rows.has(label)) rows.set(label, { min })
        rows.get(label)[variant.name] = result
      }
    }
  }
  pair('windowBg', 'windowFg windowBoldFg windowSubTextFg windowActiveTextFg placeholderFg rankAdminFg rankOwnerFg rankUserFg creditsFg currencyFg profileStatusFgOver profileAdminStartFg',
    'checkboxFg sliderBgActive sliderBgInactive activeLineFg activeLineFgError smallCloseIconFg callArrowFg callArrowMissedFg')
  pair('windowBgOver', 'windowFgOver windowBoldFgOver windowSubTextFgOver', 'smallCloseIconFgOver')
  pair('windowBgActive', 'windowFgActive')
  pair('menuBg', 'windowFg menuFgDisabled', 'menuIconFg menuSubmenuArrowFg')
  pair('menuBgOver', 'windowFgOver', 'menuIconFgOver menuSubmenuArrowFg')
  pair('boxBg', 'boxTextFg boxTextFgGood boxTextFgError boxTitleFg boxTitleAdditionalFg membersAboutLimitFg', 'boxTitleCloseFg boxTitleCloseFgOver')
  pair('boxSearchBg', 'windowFg placeholderFg')
  pair('contactsBg', 'contactsNameFg contactsStatusFg contactsStatusFgOnline')
  pair('contactsBgOver', 'contactsNameFg contactsStatusFgOver contactsStatusFgOnline')
  pair('introBg', 'introTitleFg introDescriptionFg')
  pair('tooltipBg', 'tooltipFg')
  pair('importantTooltipBg', 'importantTooltipFg importantTooltipFgLink')
  pair('toastBg', 'toastFg')
  pair('trayCounterBg', 'trayCounterFg')
  pair('trayCounterBgMute', 'trayCounterFg')
  pair('trayCounterBgMacInvert', 'trayCounterFgMacInvert')
  pair('titleBg', 'titleFg')
  pair('titleBgActive', 'titleFgActive')
  pair('titleButtonCloseBgOver', '', 'titleButtonCloseFgOver')
  pair('filterInputActiveBg', 'windowFg placeholderFgActive', 'filterInputBorderFg')
  pair('filterInputInactiveBg', 'windowFg placeholderFg')
  pair('botKbBg', 'botKbColor')
  pair('botKbDownBg', 'botKbColor')
  pair('windowBg', 'attentionButtonFg')
  pair('attentionButtonBgOver', 'attentionButtonFgOver')
  pair('searchedBarBg', 'searchedBarFg')
  pair('searchedTextMatchBg', 'searchedTextMatchFg')
  pair('searchedTextCurrentMatchBg', 'searchedTextCurrentMatchFg')
  pair('emojiPanHeaderBg', 'emojiPanHeaderFg')
  pair('emojiPanCategories', '', 'emojiIconFg emojiSubIconFgActive')
  pair('historyComposeAreaBg', 'historyComposeAreaFg historyComposeAreaFgService placeholderFg', 'historyComposeIconFg historySendIconFg')
  pair('historyComposeButtonBgOver', '', 'historyComposeIconFgOver historySendIconFgOver')
  pair('historyReplyBg', 'historyComposeAreaFg historyComposeAreaFgService', 'historyReplyIconFg historyReplyCancelFg historyReplyCancelFgOver')
  pair('historyUnreadBarBg', 'historyUnreadBarFg')
  pair('historyForwardChooseBg', 'historyForwardChooseFg')
  pair('msgServiceBg', 'msgServiceFg', 'msgBotKbIconFg msgImgReplyBarColor')
  pair('msgServiceBgSelected', 'msgServiceFg')
  pair('msgDateImgBg', 'msgDateImgFg')
  pair('msgDateImgBgOver', 'msgDateImgFg')
  pair('msgDateImgBgSelected', 'msgDateImgFg')
  pair('mediaPlayerBg', '', 'mediaPlayerActiveFg mediaPlayerInactiveFg mediaPlayerDisabledFg')
  pair('mainMenuCloudBg', '', 'mainMenuCloudFg')
  pair('notificationsBoxScreenBg', 'notificationSampleNameFg notificationSampleTextFg', 'notificationSampleCloseFg notificationSampleUserpicFg')
  for (const s of ['', 'Over']) {
    pair('activeButtonBg'+s, 'activeButtonFg'+s+' activeButtonSecondaryFg'+s)
    pair('lightButtonBg'+s, 'lightButtonFg'+s)
    pair('titleButtonBg'+s, '', 'titleButtonFg'+s)
    pair('walletTitleButtonBg'+s, '', 'walletTitleButtonFg'+s)
    pair('historyToDownBg'+s, '', 'historyToDownFg'+s)
    pair('mediaviewMenuBg'+s, 'mediaviewMenuFg')
    pair('groupCallMembersBg'+s, 'groupCallMembersFg groupCallMemberActiveStatus groupCallMemberInactiveStatus groupCallMemberNotJoinedStatus',
      'groupCallMemberActiveIcon groupCallMemberInactiveIcon groupCallMemberMutedIcon')
  }
  for (const s of ['', 'Over', 'Active']) {
    const fields = list => list.split(' ').map(x => 'dialogs'+x+s).join(' ')
    pair('dialogsBg'+s, fields('NameFg DateFg TextFg TextFgService DraftFg ScamFg'), fields('ChatIconFg SendingIconFg SentIconFg'))
    pair('dialogsUnreadBg'+s, fields('UnreadFg'))
    pair('dialogsUnreadBgMuted'+s, fields('UnreadFg'))
    pair('dialogsVerifiedIconBg'+s, '', fields('VerifiedIconFg'))
  }
  pair('dialogsBg', 'dialogsArchiveFg', 'dialogsOnlineBadgeFg dialogsMentionIconFg dialogsReactionIconFg dialogsPollIconFg')
  pair('dialogsBgOver', 'dialogsArchiveFgOver')
  pair('dialogsBgActive', '', 'dialogsOnlineBadgeFgActive')
  for (const s of ['', 'Active']) {
    pair('sideBarBg'+s, 'sideBarTextFg'+s, 'sideBarIconFg'+s)
    pair('sideBarBadgeBg'+s, 'sideBarBadgeFg')
    pair('sideBarBadgeBgMuted'+s, 'sideBarBadgeFg')
  }
  for (const d of ['In', 'Out']) {
    for (const s of ['', 'Selected']) {
      const bg = 'msg'+d+'Bg'+s
      const text = ['historyText','historyLink','historyFileName','msgFileThumbLink','media'].map(x => x+d+'Fg'+s)
      for (const role of ['Service','Date','Mono']) text.push('msg'+d+role+'Fg'+s)
      const icons = ['Active','Inactive'].map(x => 'msgWaveform'+d+x+s)
      icons.push('msgFile'+d+'Bg'+s, 'msg'+d+'ReplyBar'+(s ? 'Sel' : '')+'Color',
        'historyCallArrow'+d+'Fg'+s, 'historyCallArrowMissedInFg'+s, 'historySending'+d+'IconFg')
      if (d === 'Out') icons.push('historyOutIconFg'+s)
      else for (let i=1; i<=8; i++) text.push('historyPeer'+i+'NameFg'+s)
      pair(bg, text.join(' '), icons.join(' '))
      pair('msgFile'+d+'Bg'+s, '', 'historyFile'+d+'IconFg'+s+' historyFile'+d+'RadialFg'+s)
    }
  }
  for (const key of keys) {
    if (/^historyPeer.*(?:Userpic|SavedMessages)Bg2?$/.test(key)) pair(key, 'historyPeerUserpicFg')
    if (key.startsWith('settingsIconBg')) pair(key, '', 'settingsIconFg')
    if (key.startsWith('premiumButtonBg')) pair(key, 'premiumButtonFg')
    if (/^msgFile\dBg/.test(key)) pair(key, '', 'historyFileThumbIconFg')
    if (key.startsWith('statisticsChartLine')) pair('windowBg', '', key)
  }
  pair('outdatedBg', 'outdatedFg')
  pair('outdateSoonBg', 'outdatedFg')
  pair('walletTopBg', 'walletBalanceFg walletSubBalanceFg walletTopLabelFg', 'walletTopIconFg')
  pair('mediaviewFileBg', 'mediaviewFileNameFg mediaviewFileSizeFg mediaviewFileExtFg')
  pair('mediaviewSaveMsgBg', 'mediaviewSaveMsgFg')
  pair('mediaviewVideoBg', 'mediaviewPlaybackProgressFg', 'mediaviewPlaybackIconFg mediaviewPlaybackIconFgOver mediaviewPipControlsFg mediaviewPipControlsFgOver')
  pair('mediaviewCaptionBg', 'mediaviewCaptionFg mediaviewTextLinkFg', '', 'mediaviewVideoBg')
  pair('mediaviewControlBg', '', 'mediaviewControlFg', 'mediaviewVideoBg')
  pair('callBg', 'callNameFg callStatusFg')
  pair('callBgOpaque', 'callNameFg callStatusFg')
  pair('callBarBg', 'callBarFg')
  pair('callBarBgMuted', 'callBarFg')
  pair('callIconBg', '', 'callIconFg', 'callBgOpaque')
  pair('callIconBgActive', '', 'callIconFgActive', 'callBgOpaque')
  pair('callAnswerBg', '', 'callIconFg')
  pair('callHangupBg', '', 'callIconFg')
  pair('groupCallBg', 'groupCallActiveFg groupCallVideoTextFg groupCallVideoSubTextFg')
  for (const bg of ['groupCallLive1','groupCallMuted1','groupCallForceMuted1']) pair(bg, '', 'groupCallIconFg')
  pair('youtubePlayIconBg', '', 'youtubePlayIconFg')
  pair('videoPlayIconBg', '', 'videoPlayIconFg')
  pair('profileVerifiedCheckBg', '', 'profileVerifiedCheckFg')
  pair('mapPointDrop', '', 'mapPointDot')
}

const exceptions = {}
const outputs = new Map()
for (const variant of [nott, rokkr, dagr]) {
  const content = scheme(theme(variant))
  checks(variant, parse(content))
  outputs.set('NOTT ' + variant.name + '.tdesktop-theme', archive({
    'colors.tdesktop-theme': Buffer.from(content),
    'tiled.png': tile(variant.colors.night),
  }))
}
if (failures.length) throw Error('\n' + failures.join('\n'))

const start = '<!-- contrast:start -->'
const end = '<!-- contrast:end -->'
const design = read('DESIGN.md')
assert(design.indexOf(start) >= 0 && design.indexOf(end) > design.indexOf(start))
const table = [
  start, '', '| Pair | Minimum | Nótt | Rökkr | Dagr |', '| --- | ---: | ---: | ---: | ---: |',
  ...Array.from(rows, ([label, row]) => {
    assert(row.Nótt && row.Rökkr && row.Dagr)
    return '| ' + [label, row.min, row.Nótt, row.Rökkr, row.Dagr].join(' | ') + ' |'
  }), '', end,
].join('\n')
outputs.set('DESIGN.md', Buffer.from(design.slice(0, design.indexOf(start)) + table +
  design.slice(design.indexOf(end) + end.length)))

for (const [path, data] of outputs) {
  if (process.argv.includes('--check')) {
    assert(readFileSync(file(path)).equals(data), path + ' is out of date')
  } else {
    writeFileSync(file(path), data)
  }
}
console.log(keys.length + ' keys and ' + rows.size + ' contrast pairs per theme.')

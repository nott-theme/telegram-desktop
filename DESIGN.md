# Design notes

The three themes follow the [macOS port](https://github.com/nott-theme/telegram-macos/blob/main/DESIGN.md).
All three archives are built by scripts/build.mjs from the local copy of the [NOTT palette](https://github.com/nott-theme/nott/blob/main/palette/palette.json).

## Surfaces

Night is the chat ground and the space between settings groups. Base fills the list, header, compose bar, incoming messages, menus and dialogs. Raised marks hover and tooltips. Search fields use Raised on Nótt and Rökkr and Night on Dagr. Line separates blocks of the same colour. Focus stays neutral.

Desktop can keep an earlier wallpaper when a theme has no image. Each archive includes a solid 16 × 16 Night tile named `tiled.png`. Desktop keeps the service colours when it uses the theme background. Choosing another wallpaper can change them. Pictures live in [nott-theme/wallpapers](https://github.com/nott-theme/wallpapers).

## Chats

The active chat and outgoing messages use Selection. Desktop has separate keys for active names and previews, so Dagr can use its light Selection with dark text. Selected incoming messages use Selection too. Selected outgoing messages mix Base into Selection so the highlight stays visible. Desktop uses these same fills for selected text. Bubble shadows are transparent.

Foreground carries the text. Foreground 2 carries previews, dates, views and checks inside messages. Service messages and dates use Foreground 2 on Base. Links and reply titles use blue, and code uses cyan. On Dagr, outgoing and selected messages use ANSI 12 and 14 for extra contrast.

Group names use the content accents. Desktop has eight slots, so orange appears twice. Selected names use deeper shades on Dagr. On Rökkr's lighter Selection, red and violet names take Foreground at 20% so they keep 4.5:1. Both ends of each avatar use the same deep Dagr accent under white initials.

## Controls

Desktop separates accent text from filled buttons. Nótt uses Core for accent text and Dagr uses Core fill. On Rökkr's lighter Base, Core is 4.2:1, so its accent text is the Rose accent at 6.8:1, the rose the palette tunes for text. All three use Core fill under white labels and unread counts. The muted badge shares the white number. Nótt blends Comment at 78% over Base to keep that number readable; Rökkr uses Muted, where white is 4.7:1.

List checks, play buttons, played waveforms and active controls use Core. On Dagr Selection they use Core fill. On Rökkr Selection, where Core is 2.8:1, they use the Rose accent at 4.5:1, and the glyph on the play button is Base. The send arrow has its own key and uses Core fill. Desktop has no separate radio or toggle keys in this palette. The shared active fill, checkbox outline and slider keys cover those controls.

Danger, Success and Warning mark status. Dagr uses deeper status shades on Selection and a little Foreground in hover text. Calls, the call bar and the media viewer stay dark in every theme: Rökkr's own greys on Rökkr, Nótt's on Nótt and Dagr. Gradient stops match and shadows are transparent or faint Night.

## Format and checks

`scripts/keys.txt` lists the 587 keys from `ui/colors.palette` in desktop-app/lib_ui. The build checks each key once, in source order. The scheme in `colors.tdesktop-theme` uses six or eight hex digits, with alpha last, or a reference to an earlier key. The archive uses stored entries and fixed dates.

## Contrast

Ratios are measured against 1. Text needs 4.5 and icons need 3. The build resolves references and composites transparent colours before measuring. The table uses the window behind floating panels and a dark video frame behind media controls and captions. Photos and video frames vary, so these checks cannot predict every frame.

There are no accepted exceptions.

<!-- contrast:start -->

| Pair | Minimum | Nótt | Rökkr | Dagr |
| --- | ---: | ---: | ---: | ---: |
| windowFg on windowBg | 4.5 | 15.48 | 13.38 | 17.88 |
| windowBoldFg on windowBg | 4.5 | 15.48 | 13.38 | 17.88 |
| windowSubTextFg on windowBg | 4.5 | 9.44 | 8.71 | 8.13 |
| windowActiveTextFg on windowBg | 4.5 | 4.97 | 6.75 | 4.63 |
| placeholderFg on windowBg | 4.5 | 9.44 | 8.71 | 8.13 |
| rankAdminFg on windowBg | 4.5 | 10.21 | 8.69 | 5.20 |
| rankOwnerFg on windowBg | 4.5 | 7.08 | 6.03 | 6.61 |
| rankUserFg on windowBg | 4.5 | 9.44 | 8.71 | 8.13 |
| creditsFg on windowBg | 4.5 | 11.05 | 9.40 | 5.14 |
| currencyFg on windowBg | 4.5 | 9.90 | 8.43 | 5.43 |
| profileStatusFgOver on windowBg | 4.5 | 9.44 | 8.71 | 8.13 |
| profileAdminStartFg on windowBg | 4.5 | 4.97 | 6.75 | 4.63 |
| checkboxFg on windowBg | 3 | 5.55 | 5.57 | 5.60 |
| sliderBgActive on windowBg | 3 | 4.97 | 4.23 | 3.67 |
| sliderBgInactive on windowBg | 3 | 5.55 | 5.57 | 5.60 |
| activeLineFg on windowBg | 3 | 9.44 | 8.71 | 8.13 |
| activeLineFgError on windowBg | 3 | 8.04 | 6.84 | 4.66 |
| smallCloseIconFg on windowBg | 3 | 5.55 | 5.57 | 5.60 |
| callArrowFg on windowBg | 3 | 10.21 | 8.69 | 3.92 |
| callArrowMissedFg on windowBg | 3 | 8.04 | 6.84 | 4.66 |
| windowFgOver on windowBgOver | 4.5 | 14.11 | 12.37 | 16.99 |
| windowBoldFgOver on windowBgOver | 4.5 | 14.11 | 12.37 | 16.99 |
| windowSubTextFgOver on windowBgOver | 4.5 | 8.61 | 8.06 | 7.73 |
| smallCloseIconFgOver on windowBgOver | 3 | 8.61 | 8.06 | 7.73 |
| windowFgActive on windowBgActive | 4.5 | 4.63 | 4.63 | 4.63 |
| windowFg on menuBg | 4.5 | 15.48 | 13.38 | 17.88 |
| menuFgDisabled on menuBg | 4.5 | 9.44 | 8.71 | 8.13 |
| menuIconFg on menuBg | 3 | 5.55 | 5.57 | 5.60 |
| menuSubmenuArrowFg on menuBg | 3 | 5.55 | 5.57 | 5.60 |
| windowFgOver on menuBgOver | 4.5 | 14.11 | 12.37 | 16.99 |
| menuIconFgOver on menuBgOver | 3 | 8.61 | 8.06 | 7.73 |
| menuSubmenuArrowFg on menuBgOver | 3 | 5.06 | 5.15 | 5.32 |
| boxTextFg on boxBg | 4.5 | 15.48 | 13.38 | 17.88 |
| boxTextFgGood on boxBg | 4.5 | 10.21 | 8.69 | 5.20 |
| boxTextFgError on boxBg | 4.5 | 8.04 | 6.84 | 4.66 |
| boxTitleFg on boxBg | 4.5 | 15.48 | 13.38 | 17.88 |
| boxTitleAdditionalFg on boxBg | 4.5 | 9.44 | 8.71 | 8.13 |
| membersAboutLimitFg on boxBg | 4.5 | 9.44 | 8.71 | 8.13 |
| boxTitleCloseFg on boxBg | 3 | 5.55 | 5.57 | 5.60 |
| boxTitleCloseFgOver on boxBg | 3 | 9.44 | 8.71 | 8.13 |
| windowFg on boxSearchBg | 4.5 | 14.11 | 12.37 | 16.14 |
| placeholderFg on boxSearchBg | 4.5 | 8.61 | 8.06 | 7.34 |
| contactsNameFg on contactsBg | 4.5 | 15.48 | 13.38 | 17.88 |
| contactsStatusFg on contactsBg | 4.5 | 9.44 | 8.71 | 8.13 |
| contactsStatusFgOnline on contactsBg | 4.5 | 9.44 | 8.71 | 8.13 |
| contactsNameFg on contactsBgOver | 4.5 | 14.11 | 12.37 | 16.99 |
| contactsStatusFgOver on contactsBgOver | 4.5 | 8.61 | 8.06 | 7.73 |
| contactsStatusFgOnline on contactsBgOver | 4.5 | 8.61 | 8.06 | 7.73 |
| introTitleFg on introBg | 4.5 | 15.48 | 13.38 | 17.88 |
| introDescriptionFg on introBg | 4.5 | 9.44 | 8.71 | 8.13 |
| tooltipFg on tooltipBg | 4.5 | 8.61 | 8.06 | 7.73 |
| importantTooltipFg on importantTooltipBg | 4.5 | 15.48 | 13.38 | 11.66 |
| importantTooltipFgLink on importantTooltipBg | 4.5 | 9.90 | 8.43 | 7.46 |
| toastFg on toastBg | 4.5 | 15.48 | 13.38 | 11.66 |
| trayCounterFg on trayCounterBg | 4.5 | 4.63 | 4.63 | 4.63 |
| trayCounterFg on trayCounterBgMute | 4.5 | 4.73 | 4.67 | 5.60 |
| trayCounterFgMacInvert on trayCounterBgMacInvert | 4.5 | 4.63 | 4.63 | 4.63 |
| titleFg on titleBg | 4.5 | 9.44 | 8.71 | 8.13 |
| titleFgActive on titleBgActive | 4.5 | 15.48 | 13.38 | 17.88 |
| titleButtonCloseFgOver on titleButtonCloseBgOver | 3 | 4.66 | 4.66 | 4.66 |
| windowFg on filterInputActiveBg | 4.5 | 14.11 | 12.37 | 16.14 |
| placeholderFgActive on filterInputActiveBg | 4.5 | 8.61 | 8.06 | 7.34 |
| filterInputBorderFg on filterInputActiveBg | 3 | 8.61 | 8.06 | 7.34 |
| windowFg on filterInputInactiveBg | 4.5 | 14.11 | 12.37 | 16.14 |
| placeholderFg on filterInputInactiveBg | 4.5 | 8.61 | 8.06 | 7.34 |
| botKbColor on botKbBg | 4.5 | 14.11 | 12.37 | 16.99 |
| botKbColor on botKbDownBg | 4.5 | 11.97 | 10.42 | 13.45 |
| attentionButtonFg on windowBg | 4.5 | 8.04 | 6.84 | 4.66 |
| attentionButtonFgOver on attentionButtonBgOver | 4.5 | 7.33 | 6.33 | 4.69 |
| searchedBarFg on searchedBarBg | 4.5 | 8.61 | 8.06 | 7.73 |
| searchedTextMatchFg on searchedTextMatchBg | 4.5 | 10.31 | 8.89 | 13.37 |
| searchedTextCurrentMatchFg on searchedTextCurrentMatchBg | 4.5 | 10.83 | 10.83 | 4.89 |
| emojiPanHeaderFg on emojiPanHeaderBg | 4.5 | 9.44 | 8.71 | 8.13 |
| emojiIconFg on emojiPanCategories | 3 | 5.06 | 5.15 | 5.32 |
| emojiSubIconFgActive on emojiPanCategories | 3 | 4.53 | 3.91 | 3.49 |
| historyComposeAreaFg on historyComposeAreaBg | 4.5 | 15.48 | 13.38 | 17.88 |
| historyComposeAreaFgService on historyComposeAreaBg | 4.5 | 9.44 | 8.71 | 8.13 |
| placeholderFg on historyComposeAreaBg | 4.5 | 9.44 | 8.71 | 8.13 |
| historyComposeIconFg on historyComposeAreaBg | 3 | 5.55 | 5.57 | 5.60 |
| historySendIconFg on historyComposeAreaBg | 3 | 3.94 | 3.35 | 4.63 |
| historyComposeIconFgOver on historyComposeButtonBgOver | 3 | 8.61 | 8.06 | 7.73 |
| historySendIconFgOver on historyComposeButtonBgOver | 3 | 3.59 | 3.10 | 4.40 |
| historyComposeAreaFg on historyReplyBg | 4.5 | 15.48 | 13.38 | 17.88 |
| historyComposeAreaFgService on historyReplyBg | 4.5 | 9.44 | 8.71 | 8.13 |
| historyReplyIconFg on historyReplyBg | 3 | 4.97 | 4.23 | 3.67 |
| historyReplyCancelFg on historyReplyBg | 3 | 5.55 | 5.57 | 5.60 |
| historyReplyCancelFgOver on historyReplyBg | 3 | 9.44 | 8.71 | 8.13 |
| historyUnreadBarFg on historyUnreadBarBg | 4.5 | 9.44 | 8.71 | 8.13 |
| historyForwardChooseFg on historyForwardChooseBg | 4.5 | 17.09 | 14.69 | 6.33 |
| msgServiceFg on msgServiceBg | 4.5 | 9.44 | 8.71 | 8.13 |
| msgBotKbIconFg on msgServiceBg | 3 | 9.44 | 8.71 | 8.13 |
| msgImgReplyBarColor on msgServiceBg | 3 | 9.44 | 8.71 | 8.13 |
| msgServiceFg on msgServiceBgSelected | 4.5 | 6.29 | 5.79 | 6.08 |
| msgDateImgFg on msgDateImgBg | 4.5 | 9.44 | 8.71 | 9.44 |
| msgDateImgFg on msgDateImgBgOver | 4.5 | 9.44 | 8.71 | 9.44 |
| msgDateImgFg on msgDateImgBgSelected | 4.5 | 6.29 | 5.79 | 6.29 |
| mediaPlayerActiveFg on mediaPlayerBg | 3 | 4.97 | 4.23 | 3.67 |
| mediaPlayerInactiveFg on mediaPlayerBg | 3 | 5.55 | 5.57 | 5.60 |
| mediaPlayerDisabledFg on mediaPlayerBg | 3 | 5.55 | 5.57 | 5.60 |
| mainMenuCloudFg on mainMenuCloudBg | 3 | 4.63 | 4.63 | 4.63 |
| notificationSampleNameFg on notificationsBoxScreenBg | 4.5 | 10.31 | 8.89 | 10.31 |
| notificationSampleTextFg on notificationsBoxScreenBg | 4.5 | 6.29 | 5.79 | 6.29 |
| notificationSampleCloseFg on notificationsBoxScreenBg | 3 | 6.29 | 5.79 | 6.29 |
| notificationSampleUserpicFg on notificationsBoxScreenBg | 3 | 3.31 | 4.49 | 3.31 |
| activeButtonFg on activeButtonBg | 4.5 | 4.63 | 4.63 | 4.63 |
| activeButtonSecondaryFg on activeButtonBg | 4.5 | 4.63 | 4.63 | 4.63 |
| lightButtonFg on lightButtonBg | 4.5 | 4.97 | 6.75 | 4.63 |
| titleButtonFg on titleButtonBg | 3 | 5.55 | 5.57 | 5.60 |
| walletTitleButtonFg on walletTitleButtonBg | 3 | 6.39 | 6.37 | 6.39 |
| historyToDownFg on historyToDownBg | 3 | 5.55 | 5.57 | 5.60 |
| mediaviewMenuFg on mediaviewMenuBg | 4.5 | 15.48 | 13.38 | 15.48 |
| groupCallMembersFg on groupCallMembersBg | 4.5 | 15.48 | 13.38 | 15.48 |
| groupCallMemberActiveStatus on groupCallMembersBg | 4.5 | 10.21 | 8.69 | 10.21 |
| groupCallMemberInactiveStatus on groupCallMembersBg | 4.5 | 9.90 | 8.43 | 9.90 |
| groupCallMemberNotJoinedStatus on groupCallMembersBg | 4.5 | 9.44 | 8.71 | 9.44 |
| groupCallMemberActiveIcon on groupCallMembersBg | 3 | 10.21 | 8.69 | 10.21 |
| groupCallMemberInactiveIcon on groupCallMembersBg | 3 | 5.55 | 5.57 | 5.55 |
| groupCallMemberMutedIcon on groupCallMembersBg | 3 | 8.04 | 6.84 | 8.04 |
| activeButtonFgOver on activeButtonBgOver | 4.5 | 4.63 | 4.63 | 4.63 |
| activeButtonSecondaryFgOver on activeButtonBgOver | 4.5 | 4.63 | 4.63 | 4.63 |
| lightButtonFgOver on lightButtonBgOver | 4.5 | 4.53 | 6.25 | 4.67 |
| titleButtonFgOver on titleButtonBgOver | 3 | 8.61 | 8.06 | 7.73 |
| walletTitleButtonFgOver on walletTitleButtonBgOver | 3 | 8.61 | 8.06 | 8.61 |
| historyToDownFgOver on historyToDownBgOver | 3 | 8.61 | 8.06 | 7.73 |
| mediaviewMenuFg on mediaviewMenuBgOver | 4.5 | 14.11 | 12.37 | 14.11 |
| groupCallMembersFg on groupCallMembersBgOver | 4.5 | 14.11 | 12.37 | 14.11 |
| groupCallMemberActiveStatus on groupCallMembersBgOver | 4.5 | 9.31 | 8.03 | 9.31 |
| groupCallMemberInactiveStatus on groupCallMembersBgOver | 4.5 | 9.03 | 7.79 | 9.03 |
| groupCallMemberNotJoinedStatus on groupCallMembersBgOver | 4.5 | 8.61 | 8.06 | 8.61 |
| groupCallMemberActiveIcon on groupCallMembersBgOver | 3 | 9.31 | 8.03 | 9.31 |
| groupCallMemberInactiveIcon on groupCallMembersBgOver | 3 | 5.06 | 5.15 | 5.06 |
| groupCallMemberMutedIcon on groupCallMembersBgOver | 3 | 7.33 | 6.33 | 7.33 |
| dialogsNameFg on dialogsBg | 4.5 | 15.48 | 13.38 | 17.88 |
| dialogsDateFg on dialogsBg | 4.5 | 9.44 | 8.71 | 8.13 |
| dialogsTextFg on dialogsBg | 4.5 | 9.44 | 8.71 | 8.13 |
| dialogsTextFgService on dialogsBg | 4.5 | 9.44 | 8.71 | 8.13 |
| dialogsDraftFg on dialogsBg | 4.5 | 8.04 | 6.84 | 4.66 |
| dialogsScamFg on dialogsBg | 4.5 | 8.04 | 6.84 | 4.66 |
| dialogsChatIconFg on dialogsBg | 3 | 15.48 | 13.38 | 17.88 |
| dialogsSendingIconFg on dialogsBg | 3 | 5.55 | 5.57 | 5.60 |
| dialogsSentIconFg on dialogsBg | 3 | 4.97 | 4.23 | 3.67 |
| dialogsUnreadFg on dialogsUnreadBg | 4.5 | 4.63 | 4.63 | 4.63 |
| dialogsUnreadFg on dialogsUnreadBgMuted | 4.5 | 4.73 | 4.67 | 5.60 |
| dialogsVerifiedIconFg on dialogsVerifiedIconBg | 3 | 4.63 | 4.63 | 4.63 |
| dialogsNameFgOver on dialogsBgOver | 4.5 | 14.11 | 12.37 | 16.99 |
| dialogsDateFgOver on dialogsBgOver | 4.5 | 8.61 | 8.06 | 7.73 |
| dialogsTextFgOver on dialogsBgOver | 4.5 | 8.61 | 8.06 | 7.73 |
| dialogsTextFgServiceOver on dialogsBgOver | 4.5 | 8.61 | 8.06 | 7.73 |
| dialogsDraftFgOver on dialogsBgOver | 4.5 | 7.33 | 6.33 | 4.69 |
| dialogsScamFgOver on dialogsBgOver | 4.5 | 7.33 | 6.33 | 4.69 |
| dialogsChatIconFgOver on dialogsBgOver | 3 | 14.11 | 12.37 | 16.99 |
| dialogsSendingIconFgOver on dialogsBgOver | 3 | 5.06 | 5.15 | 5.32 |
| dialogsSentIconFgOver on dialogsBgOver | 3 | 4.53 | 3.91 | 3.49 |
| dialogsUnreadFgOver on dialogsUnreadBgOver | 4.5 | 4.63 | 4.63 | 4.63 |
| dialogsUnreadFgOver on dialogsUnreadBgMutedOver | 4.5 | 4.73 | 4.67 | 5.60 |
| dialogsVerifiedIconFgOver on dialogsVerifiedIconBgOver | 3 | 4.63 | 4.63 | 4.63 |
| dialogsNameFgActive on dialogsBgActive | 4.5 | 10.31 | 8.89 | 13.37 |
| dialogsDateFgActive on dialogsBgActive | 4.5 | 6.29 | 5.79 | 6.08 |
| dialogsTextFgActive on dialogsBgActive | 4.5 | 6.29 | 5.79 | 6.08 |
| dialogsTextFgServiceActive on dialogsBgActive | 4.5 | 6.29 | 5.79 | 6.08 |
| dialogsDraftFgActive on dialogsBgActive | 4.5 | 5.35 | 4.55 | 4.67 |
| dialogsScamFgActive on dialogsBgActive | 4.5 | 5.35 | 4.55 | 4.67 |
| dialogsChatIconFgActive on dialogsBgActive | 3 | 10.31 | 8.89 | 13.37 |
| dialogsSendingIconFgActive on dialogsBgActive | 3 | 6.29 | 5.79 | 6.08 |
| dialogsSentIconFgActive on dialogsBgActive | 3 | 3.31 | 4.49 | 3.46 |
| dialogsUnreadFgActive on dialogsUnreadBgActive | 4.5 | 4.63 | 4.63 | 4.63 |
| dialogsUnreadFgActive on dialogsUnreadBgMutedActive | 4.5 | 4.73 | 4.67 | 5.60 |
| dialogsVerifiedIconFgActive on dialogsVerifiedIconBgActive | 3 | 4.63 | 4.63 | 4.63 |
| dialogsArchiveFg on dialogsBg | 4.5 | 9.44 | 8.71 | 8.13 |
| dialogsOnlineBadgeFg on dialogsBg | 3 | 10.21 | 8.69 | 3.92 |
| dialogsMentionIconFg on dialogsBg | 3 | 9.90 | 8.43 | 5.43 |
| dialogsReactionIconFg on dialogsBg | 3 | 4.97 | 4.23 | 3.67 |
| dialogsPollIconFg on dialogsBg | 3 | 7.08 | 6.03 | 6.61 |
| dialogsArchiveFgOver on dialogsBgOver | 4.5 | 8.61 | 8.06 | 7.73 |
| dialogsOnlineBadgeFgActive on dialogsBgActive | 3 | 6.80 | 5.77 | 3.89 |
| sideBarTextFg on sideBarBg | 4.5 | 9.44 | 8.71 | 8.13 |
| sideBarIconFg on sideBarBg | 3 | 5.55 | 5.57 | 5.60 |
| sideBarBadgeFg on sideBarBadgeBg | 4.5 | 4.63 | 4.63 | 4.63 |
| sideBarBadgeFg on sideBarBadgeBgMuted | 4.5 | 4.73 | 4.67 | 5.60 |
| sideBarTextFgActive on sideBarBgActive | 4.5 | 10.31 | 8.89 | 13.37 |
| sideBarIconFgActive on sideBarBgActive | 3 | 3.31 | 4.49 | 3.46 |
| sideBarBadgeFg on sideBarBadgeBgActive | 4.5 | 4.63 | 4.63 | 4.63 |
| sideBarBadgeFg on sideBarBadgeBgMutedActive | 4.5 | 4.73 | 4.67 | 5.60 |
| historyTextInFg on msgInBg | 4.5 | 15.48 | 13.38 | 17.88 |
| historyLinkInFg on msgInBg | 4.5 | 9.90 | 8.43 | 5.43 |
| historyFileNameInFg on msgInBg | 4.5 | 15.48 | 13.38 | 17.88 |
| msgFileThumbLinkInFg on msgInBg | 4.5 | 9.90 | 8.43 | 5.43 |
| mediaInFg on msgInBg | 4.5 | 9.44 | 8.71 | 8.13 |
| msgInServiceFg on msgInBg | 4.5 | 9.90 | 8.43 | 5.43 |
| msgInDateFg on msgInBg | 4.5 | 9.44 | 8.71 | 8.13 |
| msgInMonoFg on msgInBg | 4.5 | 12.89 | 10.97 | 4.83 |
| historyPeer1NameFg on msgInBg | 4.5 | 7.16 | 6.09 | 4.70 |
| historyPeer2NameFg on msgInBg | 4.5 | 11.73 | 9.98 | 5.19 |
| historyPeer3NameFg on msgInBg | 4.5 | 9.43 | 8.03 | 6.55 |
| historyPeer4NameFg on msgInBg | 4.5 | 9.90 | 8.43 | 5.43 |
| historyPeer5NameFg on msgInBg | 4.5 | 7.08 | 6.03 | 6.61 |
| historyPeer6NameFg on msgInBg | 4.5 | 11.93 | 10.15 | 7.10 |
| historyPeer7NameFg on msgInBg | 4.5 | 12.89 | 10.97 | 4.83 |
| historyPeer8NameFg on msgInBg | 4.5 | 9.43 | 8.03 | 6.55 |
| msgWaveformInActive on msgInBg | 3 | 4.97 | 4.23 | 3.67 |
| msgWaveformInInactive on msgInBg | 3 | 5.55 | 5.57 | 5.60 |
| msgFileInBg on msgInBg | 3 | 4.97 | 4.23 | 3.67 |
| msgInReplyBarColor on msgInBg | 3 | 9.90 | 8.43 | 5.43 |
| historyCallArrowInFg on msgInBg | 3 | 10.21 | 8.69 | 3.92 |
| historyCallArrowMissedInFg on msgInBg | 3 | 8.04 | 6.84 | 4.66 |
| historySendingInIconFg on msgInBg | 3 | 9.44 | 8.71 | 8.13 |
| historyFileInIconFg on msgFileInBg | 3 | 4.97 | 4.23 | 3.67 |
| historyFileInRadialFg on msgFileInBg | 3 | 4.97 | 4.23 | 3.67 |
| historyTextInFgSelected on msgInBgSelected | 4.5 | 10.31 | 8.89 | 13.37 |
| historyLinkInFgSelected on msgInBgSelected | 4.5 | 6.60 | 5.60 | 5.31 |
| historyFileNameInFgSelected on msgInBgSelected | 4.5 | 10.31 | 8.89 | 13.37 |
| msgFileThumbLinkInFgSelected on msgInBgSelected | 4.5 | 6.60 | 5.60 | 5.31 |
| mediaInFgSelected on msgInBgSelected | 4.5 | 6.29 | 5.79 | 6.08 |
| msgInServiceFgSelected on msgInBgSelected | 4.5 | 6.60 | 5.60 | 5.31 |
| msgInDateFgSelected on msgInBgSelected | 4.5 | 6.29 | 5.79 | 6.08 |
| msgInMonoFgSelected on msgInBgSelected | 4.5 | 8.59 | 7.29 | 4.64 |
| historyPeer1NameFgSelected on msgInBgSelected | 4.5 | 4.77 | 4.69 | 4.67 |
| historyPeer2NameFgSelected on msgInBgSelected | 4.5 | 7.81 | 6.63 | 5.08 |
| historyPeer3NameFgSelected on msgInBgSelected | 4.5 | 6.28 | 5.33 | 4.90 |
| historyPeer4NameFgSelected on msgInBgSelected | 4.5 | 6.60 | 5.60 | 5.31 |
| historyPeer5NameFgSelected on msgInBgSelected | 4.5 | 4.72 | 4.76 | 4.94 |
| historyPeer6NameFgSelected on msgInBgSelected | 4.5 | 7.95 | 6.75 | 5.31 |
| historyPeer7NameFgSelected on msgInBgSelected | 4.5 | 8.59 | 7.29 | 4.64 |
| historyPeer8NameFgSelected on msgInBgSelected | 4.5 | 6.28 | 5.33 | 4.90 |
| msgWaveformInActiveSelected on msgInBgSelected | 3 | 3.31 | 4.49 | 3.46 |
| msgWaveformInInactiveSelected on msgInBgSelected | 3 | 3.70 | 3.70 | 4.19 |
| msgFileInBgSelected on msgInBgSelected | 3 | 3.31 | 4.49 | 3.46 |
| msgInReplyBarSelColor on msgInBgSelected | 3 | 6.60 | 5.60 | 5.31 |
| historyCallArrowInFgSelected on msgInBgSelected | 3 | 6.80 | 5.77 | 3.89 |
| historyCallArrowMissedInFgSelected on msgInBgSelected | 3 | 5.35 | 4.55 | 3.49 |
| historySendingInIconFg on msgInBgSelected | 3 | 6.29 | 5.79 | 6.08 |
| historyFileInIconFgSelected on msgFileInBgSelected | 3 | 4.97 | 6.75 | 4.63 |
| historyFileInRadialFgSelected on msgFileInBgSelected | 3 | 4.97 | 6.75 | 4.63 |
| historyTextOutFg on msgOutBg | 4.5 | 10.31 | 8.89 | 13.37 |
| historyLinkOutFg on msgOutBg | 4.5 | 6.60 | 5.60 | 5.31 |
| historyFileNameOutFg on msgOutBg | 4.5 | 10.31 | 8.89 | 13.37 |
| msgFileThumbLinkOutFg on msgOutBg | 4.5 | 6.60 | 5.60 | 5.31 |
| mediaOutFg on msgOutBg | 4.5 | 6.29 | 5.79 | 6.08 |
| msgOutServiceFg on msgOutBg | 4.5 | 6.60 | 5.60 | 5.31 |
| msgOutDateFg on msgOutBg | 4.5 | 6.29 | 5.79 | 6.08 |
| msgOutMonoFg on msgOutBg | 4.5 | 8.59 | 7.29 | 4.64 |
| msgWaveformOutActive on msgOutBg | 3 | 3.31 | 4.49 | 3.46 |
| msgWaveformOutInactive on msgOutBg | 3 | 3.70 | 3.70 | 4.19 |
| msgFileOutBg on msgOutBg | 3 | 3.31 | 4.49 | 3.46 |
| msgOutReplyBarColor on msgOutBg | 3 | 6.60 | 5.60 | 5.31 |
| historyCallArrowOutFg on msgOutBg | 3 | 6.80 | 5.77 | 3.89 |
| historyCallArrowMissedInFg on msgOutBg | 3 | 5.35 | 4.55 | 3.49 |
| historySendingOutIconFg on msgOutBg | 3 | 6.29 | 5.79 | 6.08 |
| historyOutIconFg on msgOutBg | 3 | 6.29 | 5.79 | 6.08 |
| historyFileOutIconFg on msgFileOutBg | 3 | 4.97 | 6.75 | 4.63 |
| historyFileOutRadialFg on msgFileOutBg | 3 | 4.97 | 6.75 | 4.63 |
| historyTextOutFgSelected on msgOutBgSelected | 4.5 | 11.16 | 9.57 | 14.05 |
| historyLinkOutFgSelected on msgOutBgSelected | 4.5 | 7.14 | 6.03 | 5.58 |
| historyFileNameOutFgSelected on msgOutBgSelected | 4.5 | 11.16 | 9.57 | 14.05 |
| msgFileThumbLinkOutFgSelected on msgOutBgSelected | 4.5 | 7.14 | 6.03 | 5.58 |
| mediaOutFgSelected on msgOutBgSelected | 4.5 | 6.81 | 6.23 | 6.39 |
| msgOutServiceFgSelected on msgOutBgSelected | 4.5 | 7.14 | 6.03 | 5.58 |
| msgOutDateFgSelected on msgOutBgSelected | 4.5 | 6.81 | 6.23 | 6.39 |
| msgOutMonoFgSelected on msgOutBgSelected | 4.5 | 9.30 | 7.85 | 4.87 |
| msgWaveformOutActiveSelected on msgOutBgSelected | 3 | 3.58 | 4.83 | 3.64 |
| msgWaveformOutInactiveSelected on msgOutBgSelected | 3 | 4.00 | 3.98 | 4.40 |
| msgFileOutBgSelected on msgOutBgSelected | 3 | 3.58 | 4.83 | 3.64 |
| msgOutReplyBarSelColor on msgOutBgSelected | 3 | 7.14 | 6.03 | 5.58 |
| historyCallArrowOutFgSelected on msgOutBgSelected | 3 | 7.36 | 6.21 | 4.08 |
| historyCallArrowMissedInFgSelected on msgOutBgSelected | 3 | 5.80 | 4.89 | 3.67 |
| historySendingOutIconFg on msgOutBgSelected | 3 | 6.81 | 6.23 | 6.39 |
| historyOutIconFgSelected on msgOutBgSelected | 3 | 6.81 | 6.23 | 6.39 |
| historyFileOutIconFgSelected on msgFileOutBgSelected | 3 | 4.97 | 6.75 | 4.63 |
| historyFileOutRadialFgSelected on msgFileOutBgSelected | 3 | 4.97 | 6.75 | 4.63 |
| historyPeerUserpicFg on historyPeer1UserpicBg | 4.5 | 4.70 | 4.70 | 4.70 |
| historyPeerUserpicFg on historyPeer2UserpicBg | 4.5 | 5.19 | 5.19 | 5.19 |
| historyPeerUserpicFg on historyPeer3UserpicBg | 4.5 | 6.55 | 6.55 | 6.55 |
| historyPeerUserpicFg on historyPeer4UserpicBg | 4.5 | 5.43 | 5.43 | 5.43 |
| historyPeerUserpicFg on historyPeer5UserpicBg | 4.5 | 6.61 | 6.61 | 6.61 |
| historyPeerUserpicFg on historyPeer6UserpicBg | 4.5 | 7.10 | 7.10 | 7.10 |
| historyPeerUserpicFg on historyPeer7UserpicBg | 4.5 | 4.83 | 4.83 | 4.83 |
| historyPeerUserpicFg on historyPeer8UserpicBg | 4.5 | 6.55 | 6.55 | 6.55 |
| historyPeerUserpicFg on historyPeerSavedMessagesBg | 4.5 | 5.43 | 5.43 | 5.43 |
| historyPeerUserpicFg on historyPeerArchiveUserpicBg | 4.5 | 5.60 | 5.60 | 5.60 |
| historyPeerUserpicFg on historyPeer1UserpicBg2 | 4.5 | 4.70 | 4.70 | 4.70 |
| historyPeerUserpicFg on historyPeer2UserpicBg2 | 4.5 | 5.19 | 5.19 | 5.19 |
| historyPeerUserpicFg on historyPeer3UserpicBg2 | 4.5 | 6.55 | 6.55 | 6.55 |
| historyPeerUserpicFg on historyPeer4UserpicBg2 | 4.5 | 5.43 | 5.43 | 5.43 |
| historyPeerUserpicFg on historyPeer5UserpicBg2 | 4.5 | 6.61 | 6.61 | 6.61 |
| historyPeerUserpicFg on historyPeer6UserpicBg2 | 4.5 | 7.10 | 7.10 | 7.10 |
| historyPeerUserpicFg on historyPeer7UserpicBg2 | 4.5 | 4.83 | 4.83 | 4.83 |
| historyPeerUserpicFg on historyPeer8UserpicBg2 | 4.5 | 6.55 | 6.55 | 6.55 |
| historyPeerUserpicFg on historyPeerSavedMessagesBg2 | 4.5 | 5.43 | 5.43 | 5.43 |
| settingsIconFg on settingsIconBg1 | 3 | 3.99 | 4.05 | 3.99 |
| settingsIconFg on settingsIconBg2 | 3 | 4.41 | 4.48 | 4.41 |
| settingsIconFg on settingsIconBg3 | 3 | 5.56 | 5.64 | 5.56 |
| settingsIconFg on settingsIconBg4 | 3 | 4.61 | 4.68 | 4.61 |
| settingsIconFg on settingsIconBg5 | 3 | 5.61 | 5.70 | 5.61 |
| settingsIconFg on settingsIconBg6 | 3 | 6.03 | 6.12 | 6.03 |
| settingsIconFg on settingsIconBg8 | 3 | 5.56 | 5.64 | 5.56 |
| settingsIconFg on settingsIconBgArchive | 3 | 4.75 | 4.82 | 4.75 |
| historyFileThumbIconFg on msgFile1Bg | 3 | 4.61 | 4.68 | 4.61 |
| historyFileThumbIconFg on msgFile1BgDark | 3 | 4.61 | 4.68 | 4.61 |
| historyFileThumbIconFg on msgFile1BgOver | 3 | 4.61 | 4.68 | 4.61 |
| historyFileThumbIconFg on msgFile1BgSelected | 3 | 4.61 | 4.68 | 4.61 |
| historyFileThumbIconFg on msgFile2Bg | 3 | 4.41 | 4.48 | 4.41 |
| historyFileThumbIconFg on msgFile2BgDark | 3 | 4.41 | 4.48 | 4.41 |
| historyFileThumbIconFg on msgFile2BgOver | 3 | 4.41 | 4.48 | 4.41 |
| historyFileThumbIconFg on msgFile2BgSelected | 3 | 4.41 | 4.48 | 4.41 |
| historyFileThumbIconFg on msgFile3Bg | 3 | 3.99 | 4.05 | 3.99 |
| historyFileThumbIconFg on msgFile3BgDark | 3 | 3.99 | 4.05 | 3.99 |
| historyFileThumbIconFg on msgFile3BgOver | 3 | 3.99 | 4.05 | 3.99 |
| historyFileThumbIconFg on msgFile3BgSelected | 3 | 3.99 | 4.05 | 3.99 |
| historyFileThumbIconFg on msgFile4Bg | 3 | 5.56 | 5.64 | 5.56 |
| historyFileThumbIconFg on msgFile4BgDark | 3 | 5.56 | 5.64 | 5.56 |
| historyFileThumbIconFg on msgFile4BgOver | 3 | 5.56 | 5.64 | 5.56 |
| historyFileThumbIconFg on msgFile4BgSelected | 3 | 5.56 | 5.64 | 5.56 |
| premiumButtonFg on premiumButtonBg1 | 4.5 | 4.63 | 4.63 | 4.63 |
| premiumButtonFg on premiumButtonBg2 | 4.5 | 4.63 | 4.63 | 4.63 |
| premiumButtonFg on premiumButtonBg3 | 4.5 | 4.63 | 4.63 | 4.63 |
| statisticsChartLineBlue on windowBg | 3 | 9.90 | 8.43 | 5.43 |
| statisticsChartLineGreen on windowBg | 3 | 11.73 | 9.98 | 5.19 |
| statisticsChartLineRed on windowBg | 3 | 7.16 | 6.09 | 4.70 |
| statisticsChartLineGolden on windowBg | 3 | 12.89 | 10.97 | 4.88 |
| statisticsChartLineLightblue on windowBg | 3 | 11.93 | 10.15 | 7.10 |
| statisticsChartLineLightgreen on windowBg | 3 | 10.21 | 8.69 | 3.92 |
| statisticsChartLineOrange on windowBg | 3 | 9.43 | 8.03 | 6.55 |
| statisticsChartLineIndigo on windowBg | 3 | 7.08 | 6.03 | 6.61 |
| statisticsChartLinePurple on windowBg | 3 | 7.93 | 6.75 | 6.09 |
| statisticsChartLineCyan on windowBg | 3 | 12.89 | 10.97 | 4.83 |
| outdatedFg on outdatedBg | 4.5 | 4.66 | 4.66 | 4.66 |
| outdatedFg on outdateSoonBg | 4.5 | 5.14 | 5.14 | 5.14 |
| walletBalanceFg on walletTopBg | 4.5 | 15.48 | 13.38 | 15.48 |
| walletSubBalanceFg on walletTopBg | 4.5 | 9.44 | 8.71 | 9.44 |
| walletTopLabelFg on walletTopBg | 4.5 | 9.44 | 8.71 | 9.44 |
| walletTopIconFg on walletTopBg | 3 | 9.44 | 8.71 | 9.44 |
| mediaviewFileNameFg on mediaviewFileBg | 4.5 | 15.48 | 13.38 | 15.48 |
| mediaviewFileSizeFg on mediaviewFileBg | 4.5 | 9.44 | 8.71 | 9.44 |
| mediaviewFileExtFg on mediaviewFileBg | 4.5 | 15.48 | 13.38 | 15.48 |
| mediaviewSaveMsgFg on mediaviewSaveMsgBg | 4.5 | 15.48 | 13.38 | 11.66 |
| mediaviewPlaybackProgressFg on mediaviewVideoBg | 4.5 | 10.61 | 9.66 | 10.61 |
| mediaviewPlaybackIconFg on mediaviewVideoBg | 3 | 10.87 | 9.97 | 10.87 |
| mediaviewPlaybackIconFgOver on mediaviewVideoBg | 3 | 17.82 | 15.30 | 17.82 |
| mediaviewPipControlsFg on mediaviewVideoBg | 3 | 12.71 | 11.28 | 12.71 |
| mediaviewPipControlsFgOver on mediaviewVideoBg | 3 | 17.82 | 15.30 | 17.82 |
| mediaviewCaptionFg on mediaviewCaptionBg | 4.5 | 17.82 | 15.30 | 17.82 |
| mediaviewTextLinkFg on mediaviewCaptionBg | 4.5 | 11.40 | 9.64 | 11.40 |
| mediaviewControlFg on mediaviewControlBg | 3 | 17.82 | 15.30 | 17.82 |
| callNameFg on callBg | 4.5 | 15.48 | 13.38 | 13.64 |
| callStatusFg on callBg | 4.5 | 9.44 | 8.71 | 8.32 |
| callNameFg on callBgOpaque | 4.5 | 15.48 | 13.38 | 15.48 |
| callStatusFg on callBgOpaque | 4.5 | 9.44 | 8.71 | 9.44 |
| callBarFg on callBarBg | 4.5 | 10.31 | 8.89 | 10.31 |
| callBarFg on callBarBgMuted | 4.5 | 11.97 | 10.42 | 11.97 |
| callIconFg on callIconBg | 3 | 11.34 | 9.36 | 11.34 |
| callIconFgActive on callIconBgActive | 3 | 12.58 | 11.00 | 12.58 |
| callIconFg on callAnswerBg | 3 | 3.33 | 3.38 | 3.33 |
| callIconFg on callHangupBg | 3 | 3.96 | 4.02 | 3.96 |
| groupCallActiveFg on groupCallBg | 4.5 | 11.40 | 9.64 | 11.40 |
| groupCallVideoTextFg on groupCallBg | 4.5 | 13.52 | 11.98 | 13.52 |
| groupCallVideoSubTextFg on groupCallBg | 4.5 | 9.93 | 9.05 | 9.93 |
| groupCallIconFg on groupCallLive1 | 3 | 4.41 | 4.48 | 4.41 |
| groupCallIconFg on groupCallMuted1 | 3 | 10.31 | 8.89 | 10.31 |
| groupCallIconFg on groupCallForceMuted1 | 3 | 10.31 | 8.89 | 10.31 |
| youtubePlayIconFg on youtubePlayIconBg | 3 | 4.63 | 4.63 | 4.63 |
| videoPlayIconFg on videoPlayIconBg | 3 | 16.70 | 14.37 | 3.35 |
| profileVerifiedCheckFg on profileVerifiedCheckBg | 3 | 4.63 | 4.63 | 4.63 |
| mapPointDot on mapPointDrop | 3 | 4.63 | 4.63 | 4.63 |

<!-- contrast:end -->

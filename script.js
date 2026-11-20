    /* ============================================================
   WEDDING INVITATION - ALL JAVASCRIPT
   ============================================================ */

    (function () {
        'use strict';

        /* ============================================================
   CONFIG â€” Cáº¥u hÃ¬nh API
   ============================================================ */
        const CONFIG = {
            // Apps Script â€” dÃ¹ng cho WRITE (no-cors, fire-and-forget)
            API_URL: 'YOUR_APPS_SCRIPT_WEB_APP_URL',
            // OpenSheet â€” dÃ¹ng cho READ (CORS-friendly)
            SHEET_BASE: 'https://opensheet.elk.sh/YOUR_GOOGLE_SHEET_ID',
            API_TIMEOUT: 8000,
        };

        /* ============================================================
   I18N â€” Translations
   ============================================================ */
        const LANG_STORAGE_KEY = 'wedding_lang';
        let currentLang = 'vi';
        try {
            const urlLang = new URLSearchParams(window.location.search).get('lang');
            if (urlLang && ['vi', 'en', 'zh'].includes(urlLang)) {
                currentLang = urlLang;
                localStorage.setItem(LANG_STORAGE_KEY, urlLang);
            } else {
                const saved = localStorage.getItem(LANG_STORAGE_KEY);
                if (saved) currentLang = saved;
            }
        } catch (e) { /* ignore */ }

        const TRANSLATIONS = {
            vi: {
                // Cover
                cover_title: 'ThÆ° má»i cÆ°á»›i',
                cover_date: 'Ngày cưới sẽ cập nhật',
                cover_invite_label: 'â”€â”€ ThÃ¢n Má»i â”€â”€',
                cover_guest_default: 'QuÃ½ khÃ¡ch',
                cover_open_btn: 'ðŸ’Œ Má»Ÿ Thiá»‡p',
                // Hero
                hero_invite: 'TrÃ¢n trá»ng kÃ­nh má»i',
                hero_subtitle: 'Ä‘áº¿n dá»± buá»•i tiá»‡c chung vui nhÃ¢n ngÃ y thÃ nh hÃ´n cá»§a chÃºng tÃ´i',
                // Couple
                couple_title: 'ChÃº Rá»ƒ & CÃ´ DÃ¢u',
                couple_groom: 'ðŸ¤µ ChÃº Rá»ƒ',
                couple_bride: 'ðŸ‘° CÃ´ DÃ¢u',
                couple_groom_father: 'Gia đình chú rể',
                couple_groom_mother: 'Thông tin sẽ cập nhật',
                couple_groom_addr: 'Địa chỉ sẽ cập nhật',
                couple_bride_mother: 'Gia đình cô dâu',
                couple_bride_addr: 'Địa chỉ sẽ cập nhật',
                // Events
                events_title: 'Sá»± Kiá»‡n CÆ°á»›i',
                event_thanhhon: 'Lá»… ThÃ nh HÃ´n',
                event_thanhhon_date: 'Ngày cưới sẽ cập nhật',
                event_thanhhon_ruocdau: 'Thời gian rước dâu sẽ cập nhật',
                event_thanhhon_lamle: 'Thời gian làm lễ sẽ cập nhật',
                event_thanhhon_donkhach: 'Thời gian đón khách sẽ cập nhật',
                event_thanhhon_place: 'Địa điểm tổ chức sẽ cập nhật',
                event_map: 'ðŸ—ºï¸ Xem báº£n Ä‘á»“',
                // Countdown
                countdown_title: 'Äáº¿m ngÆ°á»£c Ä‘áº¿n ngÃ y chung Ä‘Ã´i',
                countdown_days: 'NgÃ y',
                countdown_hours: 'Giá»',
                countdown_mins: 'PhÃºt',
                countdown_secs: 'GiÃ¢y',
                countdown_passed: 'ChÃºng tÃ´i Ä‘Ã£ thÃ nh vá»£ chá»“ng! ðŸ’•',
                // Story
                story_title: 'CÃ¢u chuyá»‡n tÃ¬nh yÃªu',
                story_1_title: 'Cột mốc sẽ cập nhật',
                story_1_desc: 'Nội dung sẽ cập nhật.',
                story_2_title: 'Cột mốc sẽ cập nhật',
                story_2_desc: 'Nội dung sẽ cập nhật.',
                story_3_title: 'Cột mốc sẽ cập nhật',
                story_3_desc: 'Nội dung sẽ cập nhật.',
                story_4_title: 'Cột mốc sẽ cập nhật',
                story_4_desc: 'Nội dung sẽ cập nhật.',
                story_5_title: 'Cột mốc sẽ cập nhật',
                story_5_desc: 'Nội dung sẽ cập nhật.',
                story_6_title: 'Cột mốc sẽ cập nhật',
                story_6_desc: 'Nội dung sẽ cập nhật.',
                // Album
                album_title: 'Album áº¢nh CÆ°á»›i',
                // Wishes
                wishes_from_guests: 'Lá»i chÃºc tá»« khÃ¡ch má»i',
                wishes_send: 'Gá»­i lá»i chÃºc',
                wishes_name_label: 'ðŸ§‘ TÃªn cá»§a báº¡n',
                wishes_name_placeholder: 'Nháº­p tÃªn cá»§a báº¡n',
                wishes_msg_label: 'ðŸ’¬ Lá»i chÃºc',
                wishes_msg_placeholder: 'Gá»­i lá»i chÃºc Ä‘áº¿n cÃ´ dÃ¢u chÃº rá»ƒ...',
                wishes_submit: 'ðŸ’ Gá»­i lá»i chÃºc',
                wishes_thanks: 'Cáº£m Æ¡n lá»i chÃºc cá»§a báº¡n! ðŸ’',
                wishes_change: 'Thay Ä‘á»•i lá»i chÃºc',
                wishes_load_more: 'Xem thÃªm lá»i chÃºc',
                // Banking
                banking_title: 'Má»«ng CÆ°á»›i Online',
                banking_intro: 'Sá»± hiá»‡n diá»‡n cá»§a báº¡n lÃ  niá»m vui vÃ  lÃ  mÃ³n quÃ  quÃ½ giÃ¡ nháº¥t. Náº¿u muá»‘n gá»­i thÃªm lá»i chÃºc phÃºc...',
                banking_toggle: 'ðŸŽ Má»«ng cÆ°á»›i',
                banking_toggle_hide: 'ðŸŽ áº¨n thÃ´ng tin',
                banking_account_label: 'STK',
                banking_bank_label: 'NgÃ¢n hÃ ng',
                banking_copy: 'ðŸ“‹ Copy STK',
                banking_copied: 'âœ… ÄÃ£ copy!',
                banking_copied_toast: 'ÄÃ£ copy sá»‘ tÃ i khoáº£n!',
                // RSVP
                rsvp_title: 'XÃ¡c nháº­n tham dá»±',
                rsvp_name_label: 'ðŸ§‘ Há» vÃ  tÃªn',
                rsvp_name_placeholder: 'Nháº­p há» vÃ  tÃªn',
                rsvp_phone_label: 'ðŸ“± Sá»‘ Ä‘iá»‡n thoáº¡i',
                rsvp_phone_placeholder: 'Nháº­p sá»‘ Ä‘iá»‡n thoáº¡i',
                rsvp_count_label: 'ðŸ‘¥ Sá»‘ ngÆ°á»i tham dá»±',
                rsvp_attend_label: 'ðŸ½ï¸ QuÃ½ khÃ¡ch sáº½ tham dá»±?',
                rsvp_yes: 'CÃ³, tÃ´i sáº½ Ä‘áº¿n',
                rsvp_no: 'Ráº¥t tiáº¿c, tÃ´i khÃ´ng thá»ƒ',
                rsvp_submit: 'âœ… XÃ¡c nháº­n',
                rsvp_thanks_title: 'Cáº£m Æ¡n quÃ½ khÃ¡ch!',
                rsvp_thanks_msg: 'ChÃºng tÃ´i ráº¥t vui khi nháº­n Ä‘Æ°á»£c xÃ¡c nháº­n cá»§a quÃ½ khÃ¡ch. Háº¹n gáº·p báº¡n táº¡i buá»•i tiá»‡c!',
                rsvp_change: 'Thay Ä‘á»•i xÃ¡c nháº­n',
                rsvp_popup_title: 'QuÃ½ khÃ¡ch sáº½ tham dá»±?',
                rsvp_popup_msg: 'HÃ£y cho chÃºng tÃ´i biáº¿t báº¡n cÃ³ thá»ƒ Ä‘áº¿n chung vui cÃ¹ng chÃºng tÃ´i khÃ´ng nhÃ©!',
                rsvp_popup_later: 'Äá»ƒ sau',
                // Toasts
                toast_wish_empty: 'Vui lÃ²ng nháº­p tÃªn vÃ  lá»i chÃºc!',
                toast_rsvp_empty: 'Vui lÃ²ng nháº­p há» vÃ  tÃªn!',
                toast_rsvp_thanks: 'Cáº£m Æ¡n báº¡n Ä‘Ã£ xÃ¡c nháº­n! ðŸŽ‰',
                // 404
                notfound_title: '404',
                notfound_msg: 'KhÃ´ng tÃ¬m tháº¥y thiá»‡p má»i',
            },
            zh: {
                // Cover
                cover_title: 'å©šç¤¼é‚€è¯·å‡½',
                cover_date: 'Ngày cưới sẽ cập nhật',
                cover_invite_label: 'â”€â”€ è¯šæŒšé‚€è¯· â”€â”€',
                cover_guest_default: 'å°Šè´µçš„å®¾å®¢',
                cover_open_btn: 'ðŸ’Œ æ‰“å¼€è¯·æŸ¬',
                // Hero
                hero_invite: 'è¯šæŒšé‚€è¯·',
                hero_subtitle: 'å‚åŠ æˆ‘ä»¬çš„å©šç¤¼å®´ä¼šï¼Œå…±åŒè§è¯æˆ‘ä»¬çš„å¹¸ç¦æ—¶åˆ»',
                // Couple
                couple_title: 'æ–°éƒŽ & æ–°å¨˜',
                couple_groom: 'ðŸ¤µ æ–°éƒŽ',
                couple_bride: 'ðŸ‘° æ–°å¨˜',
                couple_groom_father: 'Gia đình chú rể',
                couple_groom_mother: 'Thông tin sẽ cập nhật',
                couple_groom_addr: 'Địa chỉ sẽ cập nhật',
                couple_bride_mother: 'Gia đình cô dâu',
                couple_bride_addr: 'Địa chỉ sẽ cập nhật',
                // Events
                events_title: 'å©šç¤¼æ´»åŠ¨',
                event_thanhhon: 'ç»“å©šå…¸ç¤¼',
                event_thanhhon_date: 'Ngày cưới sẽ cập nhật',
                event_thanhhon_ruocdau: 'Thời gian rước dâu sẽ cập nhật',
                event_thanhhon_lamle: 'Thời gian làm lễ sẽ cập nhật',
                event_thanhhon_donkhach: 'Thời gian đón khách sẽ cập nhật',
                event_thanhhon_place: 'Địa điểm tổ chức sẽ cập nhật',
                event_map: 'ðŸ—ºï¸ æŸ¥çœ‹åœ°å›¾',
                // Countdown
                countdown_title: 'å©šç¤¼å€’è®¡æ—¶',
                countdown_days: 'å¤©',
                countdown_hours: 'æ—¶',
                countdown_mins: 'åˆ†',
                countdown_secs: 'ç§’',
                countdown_passed: 'æˆ‘ä»¬å·²ç»ç»“å©šå•¦ï¼ðŸ’•',
                // Story
                story_title: 'çˆ±æƒ…æ•…äº‹',
                story_1_title: 'Cột mốc sẽ cập nhật',
                story_1_desc: 'Nội dung sẽ cập nhật.',
                story_2_title: 'Cột mốc sẽ cập nhật',
                story_2_desc: 'Nội dung sẽ cập nhật.',
                story_3_title: 'Cột mốc sẽ cập nhật',
                story_3_desc: 'Nội dung sẽ cập nhật.',
                story_4_title: 'Cột mốc sẽ cập nhật',
                story_4_desc: 'Nội dung sẽ cập nhật.',
                story_5_title: 'Cột mốc sẽ cập nhật',
                story_5_desc: 'Nội dung sẽ cập nhật.',
                story_6_title: 'Cột mốc sẽ cập nhật',
                story_6_desc: 'Nội dung sẽ cập nhật.',
                // Album
                album_title: 'å©šçº±ç›¸å†Œ',
                // Wishes
                wishes_from_guests: 'å®¾å®¢ç¥ç¦',
                wishes_send: 'é€ä¸Šç¥ç¦',
                wishes_name_label: 'ðŸ§‘ æ‚¨çš„å§“å',
                wishes_name_placeholder: 'è¯·è¾“å…¥æ‚¨çš„å§“å',
                wishes_msg_label: 'ðŸ’¬ ç¥ç¦è¯­',
                wishes_msg_placeholder: 'é€ä¸Šæ‚¨å¯¹æ–°éƒŽæ–°å¨˜çš„ç¥ç¦...',
                wishes_submit: 'ðŸ’ é€å‡ºç¥ç¦',
                wishes_thanks: 'æ„Ÿè°¢æ‚¨çš„ç¥ç¦ï¼ðŸ’',
                wishes_change: 'ä¿®æ”¹ç¥ç¦',
                wishes_load_more: 'æŸ¥çœ‹æ›´å¤šç¥ç¦',
                // Banking
                banking_title: 'åœ¨çº¿è´ºç¤¼',
                banking_intro: 'æ‚¨çš„åˆ°æ¥å°±æ˜¯æœ€çè´µçš„ç¤¼ç‰©ã€‚å¦‚æžœæ‚¨æƒ³é€ä¸Šæ›´å¤šç¥ç¦...',
                banking_toggle: 'ðŸŽ é€è´ºç¤¼',
                banking_toggle_hide: 'ðŸŽ éšè—ä¿¡æ¯',
                banking_account_label: 'è´¦å·',
                banking_bank_label: 'é“¶è¡Œ',
                banking_copy: 'ðŸ“‹ å¤åˆ¶è´¦å·',
                banking_copied: 'âœ… å·²å¤åˆ¶ï¼',
                banking_copied_toast: 'è´¦å·å·²å¤åˆ¶ï¼',
                // RSVP
                rsvp_title: 'ç¡®è®¤å‡ºå¸­',
                rsvp_name_label: 'ðŸ§‘ å§“å',
                rsvp_name_placeholder: 'è¯·è¾“å…¥å§“å',
                rsvp_phone_label: 'ðŸ“± ç”µè¯å·ç ',
                rsvp_phone_placeholder: 'è¯·è¾“å…¥ç”µè¯å·ç ',
                rsvp_count_label: 'ðŸ‘¥ å‡ºå¸­äººæ•°',
                rsvp_attend_label: 'ðŸ½ï¸ æ‚¨æ˜¯å¦å‡ºå¸­ï¼Ÿ',
                rsvp_yes: 'æ˜¯çš„ï¼Œæˆ‘ä¼šå‡ºå¸­',
                rsvp_no: 'å¾ˆé—æ†¾ï¼Œæ— æ³•å‡ºå¸­',
                rsvp_submit: 'âœ… ç¡®è®¤',
                rsvp_thanks_title: 'æ„Ÿè°¢æ‚¨ï¼',
                rsvp_thanks_msg: 'æˆ‘ä»¬å¾ˆé«˜å…´æ”¶åˆ°æ‚¨çš„ç¡®è®¤ã€‚æœŸå¾…åœ¨å©šå®´ä¸Šä¸Žæ‚¨ç›¸è§ï¼',
                rsvp_change: 'ä¿®æ”¹ç¡®è®¤',
                rsvp_popup_title: 'æ‚¨èƒ½å‡ºå¸­å—ï¼Ÿ',
                rsvp_popup_msg: 'è¯·å‘Šè¯‰æˆ‘ä»¬æ‚¨æ˜¯å¦èƒ½æ¥å‚åŠ æˆ‘ä»¬çš„å©šå®´ï¼Œä¸Žæˆ‘ä»¬å…±äº«å–œæ‚¦ï¼',
                rsvp_popup_later: 'ç¨åŽå†è¯´',
                // Toasts
                toast_wish_empty: 'è¯·è¾“å…¥å§“åå’Œç¥ç¦è¯­ï¼',
                toast_rsvp_empty: 'è¯·è¾“å…¥å§“åï¼',
                toast_rsvp_thanks: 'æ„Ÿè°¢æ‚¨çš„ç¡®è®¤ï¼ðŸŽ‰',
                // 404
                notfound_title: '404',
                notfound_msg: 'æœªæ‰¾åˆ°é‚€è¯·å‡½',
            },
            en: {
                // Cover
                cover_title: 'Wedding Invitation',
                cover_date: 'Ngày cưới sẽ cập nhật',
                cover_invite_label: 'â”€â”€ Cordially Invite â”€â”€',
                cover_guest_default: 'Dear Guest',
                cover_open_btn: 'ðŸ’Œ Open Invitation',
                // Hero
                hero_invite: 'We cordially invite',
                hero_subtitle: 'to share in the joy of our wedding celebration',
                // Couple
                couple_title: 'Groom & Bride',
                couple_groom: 'ðŸ¤µ Groom',
                couple_bride: 'ðŸ‘° Bride',
                couple_groom_father: 'Gia đình chú rể',
                couple_groom_mother: 'Thông tin sẽ cập nhật',
                couple_groom_addr: 'Địa chỉ sẽ cập nhật',
                couple_bride_mother: 'Gia đình cô dâu',
                couple_bride_addr: 'Địa chỉ sẽ cập nhật',
                // Events
                events_title: 'Wedding Events',
                event_thanhhon: 'Wedding Ceremony',
                event_thanhhon_date: 'Ngày cưới sẽ cập nhật',
                event_thanhhon_ruocdau: 'Thời gian rước dâu sẽ cập nhật',
                event_thanhhon_lamle: 'Thời gian làm lễ sẽ cập nhật',
                event_thanhhon_donkhach: 'Thời gian đón khách sẽ cập nhật',
                event_thanhhon_place: 'Groom\'s home â€” Tan Son Hamlet, Nguyen Nghiem Commune, Quang Ngai',
                event_map: 'ðŸ—ºï¸ View map',
                // Countdown
                countdown_title: 'Counting down to our big day',
                countdown_days: 'Days',
                countdown_hours: 'Hours',
                countdown_mins: 'Minutes',
                countdown_secs: 'Seconds',
                countdown_passed: 'We are now married! ðŸ’•',
                // Story
                story_title: 'Our Love Story',
                story_1_title: 'Cột mốc sẽ cập nhật',
                story_1_desc: 'Nội dung sẽ cập nhật.',
                story_2_title: 'Cột mốc sẽ cập nhật',
                story_2_desc: 'Nội dung sẽ cập nhật.',
                story_3_title: 'Cột mốc sẽ cập nhật',
                story_3_desc: 'Nội dung sẽ cập nhật.',
                story_4_title: 'Cột mốc sẽ cập nhật',
                story_4_desc: 'Nội dung sẽ cập nhật.',
                story_5_title: 'Cột mốc sẽ cập nhật',
                story_5_desc: 'A heartwarming vu quy ceremony was held at the bride\'s home in Vinh Long...',
                story_6_title: 'Cột mốc sẽ cập nhật',
                story_6_desc: 'Nội dung sẽ cập nhật.',
                // Album
                album_title: 'Wedding Album',
                // Wishes
                wishes_from_guests: 'Wishes from guests',
                wishes_send: 'Send your wishes',
                wishes_name_label: 'ðŸ§‘ Your name',
                wishes_name_placeholder: 'Enter your name',
                wishes_msg_label: 'ðŸ’¬ Your wish',
                wishes_msg_placeholder: 'Send your wishes to the bride and groom...',
                wishes_submit: 'ðŸ’ Send wish',
                wishes_thanks: 'Thank you for your wishes! ðŸ’',
                wishes_change: 'Edit wish',
                wishes_load_more: 'Load more wishes',
                // Banking
                banking_title: 'Online Wedding Gift',
                banking_intro: 'Your presence is the greatest gift. If you would like to send your blessings...',
                banking_toggle: 'ðŸŽ Send gift',
                banking_toggle_hide: 'ðŸŽ Hide info',
                banking_account_label: 'Account',
                banking_bank_label: 'Bank',
                banking_copy: 'ðŸ“‹ Copy account',
                banking_copied: 'âœ… Copied!',
                banking_copied_toast: 'Account number copied!',
                // RSVP
                rsvp_title: 'RSVP',
                rsvp_name_label: 'ðŸ§‘ Full name',
                rsvp_name_placeholder: 'Enter your full name',
                rsvp_phone_label: 'ðŸ“± Phone number',
                rsvp_phone_placeholder: 'Enter your phone number',
                rsvp_count_label: 'ðŸ‘¥ Number of guests',
                rsvp_attend_label: 'ðŸ½ï¸ Will you attend?',
                rsvp_yes: 'Yes, I will attend',
                rsvp_no: 'Sorry, I cannot make it',
                rsvp_submit: 'âœ… Confirm',
                rsvp_thanks_title: 'Thank you!',
                rsvp_thanks_msg: 'We are delighted to receive your confirmation. See you at the celebration!',
                rsvp_change: 'Edit RSVP',
                rsvp_popup_title: 'Will you join us?',
                rsvp_popup_msg: 'Let us know whether you can come and celebrate with us!',
                rsvp_popup_later: 'Maybe later',
                // Toasts
                toast_wish_empty: 'Please enter your name and wish!',
                toast_rsvp_empty: 'Please enter your full name!',
                toast_rsvp_thanks: 'Thank you for your confirmation! ðŸŽ‰',
                // 404
                notfound_title: '404',
                notfound_msg: 'Invitation not found',
            }
        };


        function t(key) {
            return TRANSLATIONS[currentLang][key] || TRANSLATIONS['vi'][key] || key;
        }

        function applyLanguage() {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                const text = t(key);
                if (text) el.innerHTML = text;
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                const text = t(key);
                if (text) el.placeholder = text;
            });
        }

        const LANG_FLAGS = { vi: 'ðŸ‡»ðŸ‡³', en: 'ðŸ‡ºðŸ‡¸', zh: 'ðŸ‡¨ðŸ‡³' };

        function setLanguage(lang) {
            if (!TRANSLATIONS[lang]) return;
            currentLang = lang;
            try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) { /* ignore */ }
            applyLanguage();
            const btn = document.getElementById('langSelectBtn');
            if (btn) btn.textContent = LANG_FLAGS[lang] || '';
            document.querySelectorAll('.lang-select__option').forEach(opt => {
                opt.classList.toggle('active', opt.dataset.lang === lang);
            });
        }

        /* ============================================================
   API CLIENT â€” OpenSheet (read) + Apps Script (write, no-cors)
   ============================================================ */
        let _sheetCache = null;

        const API = {
            async _fetchJSON(url) {
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), CONFIG.API_TIMEOUT);
                try {
                    const res = await fetch(url, {signal: ctrl.signal});
                    clearTimeout(timer);
                    if (!res.ok) return null;
                    return await res.json();
                } catch (e) {
                    clearTimeout(timer);
                    throw e;
                }
            },

            async _getSheet() {
                if (_sheetCache) return _sheetCache;
                _sheetCache = await this._fetchJSON(`${CONFIG.SHEET_BASE}/Sheet1`);
                return _sheetCache;
            },

            _post(data) {
                // Fire-and-forget POST to Apps Script (no-cors avoids CORS block)
                try {
                    fetch(CONFIG.API_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: {'Content-Type': 'text/plain'},
                        body: JSON.stringify(data)
                    });
                } catch (e) {
                    console.warn('POST failed:', e);
                }
            },

            async getGuest(id) {
                try {
                    const rows = await this._getSheet();
                    if (Array.isArray(rows)) {
                        const row = rows.find(r => String(r.ID) === id);
                        if (row) return { id: row.ID, name: row['TÃªn gá»i'], phone: row['Sá»‘ Ä‘iá»‡n thoáº¡i'], note: row['Ghi chÃº'], attend_wedding: row['Tham dá»± tiá»‡c cÆ°á»›i'] === 'TRUE', wish: row['Lá»i chÃºc'] };
                    }
                } catch (e) {
                    console.warn('Guest lookup failed:', e);
                }
                return null;
            },

            async getWishes() {
                const wishes = [];
                try {
                    const rows = await this._getSheet();
                    if (Array.isArray(rows)) {
                        rows.filter(r => r['Lá»i chÃºc']).forEach(r => {
                            wishes.push({ name: r['TÃªn gá»i'], message: r['Lá»i chÃºc'], timestamp: r['Thá»i gian'] || '' });
                        });
                    }
                } catch (e) { /* ignore */ }
                // Also fetch passerby wishes from Sheet2
                try {
                    const passerbyRows = await this._fetchJSON(`${CONFIG.SHEET_BASE}/Sheet2`);
                    if (Array.isArray(passerbyRows)) {
                        passerbyRows.forEach(r => {
                            const vals = Object.values(r);
                            const name = r['Name'] || r['TÃªn'] || r['TÃªn gá»i'] || vals[0];
                            const msg = r['Wish'] || r['Lá»i chÃºc'] || vals[1];
                            const ts = r['Timestamp'] || r['Thá»i gian'] || vals[2] || '';
                            if (msg) wishes.push({ name: name || 'áº¨n danh', message: msg, timestamp: ts });
                        });
                    }
                } catch (e) { /* ignore */ }
                wishes.sort((a, b) => {
                    if (!a.timestamp) return 1;
                    if (!b.timestamp) return -1;
                    return new Date(b.timestamp) - new Date(a.timestamp);
                });
                return wishes;
            },

            async submitWish({id, name, message}) {
                this._post({action: 'submitWish', id, name, message});
                return {success: true};
            },

            async submitRSVP({id, attend_family, attend_wedding, num_guests, message}) {
                this._post({action: 'submitRSVP', id, attend_family, attend_wedding, num_guests, message});
                return {success: true};
            }
        };

        /* ============================================================
   URL ROUTING â€” Äá»c ID tá»« URL
   ============================================================ */
        function getIdFromURL() {
            const path = window.location.pathname.replace(/^\/|\/$/g, '');
            return path || null;
        }

        /* ============================================================
   PERSONALIZATION â€” Hiá»ƒn thá»‹ thÃ´ng tin khÃ¡ch má»i
   ============================================================ */
        let currentGuest = null;

        function capitalizeTitle(title) {
            return String(title || '').replace(/\b\w/g, c => c.toUpperCase());
        }

        function showLoading() {
            const nameEl = document.getElementById('guest-title-name');
            const photoEl = document.getElementById('guest-photo');
            if (nameEl) {
                nameEl.innerHTML = '<div class="loading-skeleton"></div>';
                nameEl.style.animation = 'none';
                nameEl.style.opacity = '1';
            }
            if (photoEl) photoEl.classList.add('hidden');
        }

        function hideLoading() {
            const nameEl = document.getElementById('guest-title-name');
            if (nameEl) {
                nameEl.innerHTML = '';
                nameEl.style.animation = '';
                nameEl.style.opacity = '';
            }
        }

        function show404() {
            document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#8B0000;text-align:center;padding:20px"><div><h1 style="font-size:72px;margin:0">' + t('notfound_title') + '</h1><p style="font-size:18px;margin-top:10px">' + t('notfound_msg') + '</p></div></div>';
        }

        function applyPersonalization(guest) {
            const guestNameEl = document.getElementById('guest-title-name');
            const guestPhotoEl = document.getElementById('guest-photo');
            const inviteNameEl = document.getElementById('invite-guest-name');

            if (guest) {
                if (guestNameEl) {
                    guestNameEl.textContent = guest.name;
                    guestNameEl.removeAttribute('data-i18n');
                }
                if (guestPhotoEl) guestPhotoEl.classList.add('hidden');
                if (inviteNameEl) {
                    inviteNameEl.textContent = guest.name;
                    inviteNameEl.removeAttribute('data-i18n');
                }
            } else {
                if (guestNameEl) {
                    guestNameEl.setAttribute('data-i18n', 'cover_guest_default');
                    guestNameEl.textContent = t('cover_guest_default');
                }
                if (guestPhotoEl) guestPhotoEl.classList.add('hidden');
                if (inviteNameEl) {
                    inviteNameEl.setAttribute('data-i18n', 'cover_guest_default');
                    inviteNameEl.textContent = t('cover_guest_default');
                }
            }
        }

        function prefillForms(guest) {
            if (!guest) return;

            const f = (id, val) => {
                const el = document.getElementById(id);
                if (el) el.value = val;
            };
            f('rsvpName', guest.name);
            f('rsvpPhone', guest.phone);
            f('wishName', guest.name);

            // Pre-fill RSVP counter
            if (guest.num_guests) {
                const countEl = document.getElementById('rsvpCount');
                if (countEl) countEl.textContent = guest.num_guests;
            }

            // Náº¿u Ä‘Ã£ RSVP trÆ°á»›c Ä‘Ã³ (check tá»« sheet)
            if (guest.attend_wedding) {
                const rsvpForm = document.getElementById('rsvpForm');
                const rsvpSuccess = document.getElementById('rsvpSuccess');
                if (rsvpForm) rsvpForm.style.display = 'none';
                if (rsvpSuccess) rsvpSuccess.classList.add('visible');
            }
        }

        async function initPersonalization() {
            const id = getIdFromURL();

            if (id) {
                showLoading();
                currentGuest = await API.getGuest(id);
                hideLoading();

                if (!currentGuest) {
                    show404();
                    return false;
                }

                applyPersonalization(currentGuest);
                prefillForms(currentGuest);
            } else {
                // No ID â€” hide RSVP form (personal), but keep wishes visible for everyone
                const rsvpSection = $('.rsvp');
                if (rsvpSection) rsvpSection.style.display = 'none';
            }
            return true;
        }

        /* ----- Data ----- */
        const WEDDING_DATE = null;
        const SAMPLE_WISHES = [];

        /* ----- DOM refs ----- */
        const $ = (s, p) => (p || document).querySelector(s);
        const $$ = (s, p) => [...(p || document).querySelectorAll(s)];
        const phoneFrame = $('#phoneFrame');
        const cover = $('#cover');
        const openBtn = $('#openBtn');
        const mainContent = $('#mainContent');
        const scrollProgress = $('#scrollProgress');
        const musicBtn = $('#musicBtn');
        const scrollTopBtn = $('#scrollTop');
        const toast = $('#toast');

        /* ============================================================
   0. MUSIC PLAYER (must be before openEnvelope)
   ============================================================ */
        const bgMusic = new Audio('music/cuoithoi.mp3');
        bgMusic.loop = true;
        bgMusic.volume = 0.5;
        let isPlaying = false;

        function tryPlayMusic() {
            if (isPlaying) return;
            bgMusic.play().then(() => {
                isPlaying = true;
                musicBtn.classList.add('playing');
            }).catch(() => {
                // Browser blocked autoplay, user can click music button
            });
        }

        musicBtn.addEventListener('click', () => {
            if (isPlaying) {
                bgMusic.pause();
                isPlaying = false;
                musicBtn.classList.remove('playing');
            } else {
                bgMusic.play().then(() => {
                    isPlaying = true;
                    musicBtn.classList.add('playing');
                }).catch(() => {});
            }
        });

        /* ============================================================
   0b. LANGUAGE SELECT
   ============================================================ */
        const langSelect = $('#langSelect');
        const langSelectBtn = $('#langSelectBtn');
        if (langSelect && langSelectBtn) {
            setLanguage(currentLang);

            langSelectBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = langSelect.classList.toggle('open');
                langSelectBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });

            $$('.lang-select__option').forEach(opt => {
                opt.addEventListener('click', (e) => {
                    e.stopPropagation();
                    setLanguage(opt.dataset.lang);
                    langSelect.classList.remove('open');
                    langSelectBtn.setAttribute('aria-expanded', 'false');
                });
            });

            document.addEventListener('click', (e) => {
                if (!langSelect.contains(e.target)) {
                    langSelect.classList.remove('open');
                    langSelectBtn.setAttribute('aria-expanded', 'false');
                }
            });
        }

        /* ============================================================
   1. PARTICLES (Cover background)
   ============================================================ */
        function initParticles() {
            const canvas = $('#particlesCanvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            let particles = [];
            let animId;

            function resize() {
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;
            }

            resize();
            window.addEventListener('resize', resize);

            class Particle {
                constructor() {
                    this.reset();
                }

                reset() {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                    this.size = Math.random() * 2.5 + 0.5;
                    this.speedY = -(Math.random() * 0.3 + 0.1);
                    this.speedX = (Math.random() - 0.5) * 0.3;
                    this.opacity = Math.random() * 0.6 + 0.2;
                    this.life = 0;
                    this.maxLife = Math.random() * 200 + 100;
                }

                update() {
                    this.y += this.speedY;
                    this.x += this.speedX;
                    this.life++;
                    if (this.life > this.maxLife || this.y < -10 || this.x < -10 || this.x > canvas.width + 10) this.reset();
                }

                draw() {
                    const fade = 1 - this.life / this.maxLife;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255,215,0,${this.opacity * fade})`;
                    ctx.fill();
                }
            }

            for (let i = 0; i < 40; i++) particles.push(new Particle());

            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                particles.forEach(p => {
                    p.update();
                    p.draw();
                });
                animId = requestAnimationFrame(animate);
            }

            animate();

            // Stop when cover is opened
            window.stopParticles = () => {
                cancelAnimationFrame(animId);
            };
        }

        /* ============================================================
   2. FALLING PETALS
   ============================================================ */
        function initPetals() {
            const container = $('#petalsContainer');
            const petalSVGs = [
                `<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="6" ry="9" fill="rgba(255,182,193,0.6)" transform="rotate(-20 10 10)"/></svg>`,
                `<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="5" ry="8" fill="rgba(255,105,180,0.5)" transform="rotate(15 10 10)"/></svg>`,
                `<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="7" ry="5" fill="rgba(255,192,203,0.5)" transform="rotate(-10 10 10)"/></svg>`
            ];

            for (let i = 0; i < 7; i++) {
                const petal = document.createElement('div');
                petal.className = 'petal';
                const size = Math.random() * 12 + 10;
                const duration = Math.random() * 6 + 8;
                const delay = Math.random() * 10;
                const drift = (Math.random() - 0.5) * 80;
                const rot = Math.random() * 360;
                petal.style.cssText = `--size:${size}px;--duration:${duration}s;--delay:${delay}s;--drift:${drift}px;--rot:${rot}deg;left:${Math.random() * 100}%`;
                petal.innerHTML = petalSVGs[Math.floor(Math.random() * petalSVGs.length)];
                container.appendChild(petal);
            }
        }

        /* ============================================================
   3. OPEN ENVELOPE
   ============================================================ */
        let isOpened = false;

        function openEnvelope() {
            if (isOpened) return;
            isOpened = true;

            // Ripple effect on button
            const rect = openBtn.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.cssText = `width:200px;height:200px;left:${rect.width / 2 - 100}px;top:${rect.height / 2 - 100}px`;
            openBtn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);

            // Start music immediately in click handler to preserve user gesture
            tryPlayMusic();

            // Slide cover up
            setTimeout(() => {
                cover.classList.add('opened');
                mainContent.style.display = 'block';

                setTimeout(() => {
                    mainContent.classList.add('visible');
                    scrollProgress.classList.add('visible');
                    fireConfetti();
                    startCountdown();
                }, 300);

                // Stop cover particles
                if (window.stopParticles) window.stopParticles();
            }, 200);
        }

        openBtn.addEventListener('click', openEnvelope);

        /* ============================================================
   4. SCROLL ANIMATIONS (IntersectionObserver)
   ============================================================ */
        function initScrollAnimations() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, {threshold: 0.15, root: null});

            // Slight delay to ensure elements are in DOM
            setTimeout(() => {
                $$('.anim').forEach((el, i) => {
                    // Add stagger delay for children within same section
                    const siblings = $$('.anim', el.parentElement);
                    const idx = siblings.indexOf(el);
                    if (idx > 0) el.style.transitionDelay = `${idx * 0.12}s`;
                    observer.observe(el);
                });
            }, 500);
        }

        /* ============================================================
   5. SCROLL PROGRESS BAR
   ============================================================ */
        function initScrollProgress() {
            const container = phoneFrame;
            let ticking = false;

            function update() {
                const scrollEl = window.innerWidth > 768 ? phoneFrame : document.documentElement;
                const scrollTop = window.innerWidth > 768 ? phoneFrame.scrollTop : window.scrollY;
                const scrollHeight = (window.innerWidth > 768 ? phoneFrame.scrollHeight : document.documentElement.scrollHeight) - window.innerHeight;
                const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
                scrollProgress.style.width = progress + '%';

                // Show/hide scroll-to-top button
                if (progress > 30) {
                    scrollTopBtn.classList.add('visible');
                } else {
                    scrollTopBtn.classList.remove('visible');
                }
                ticking = false;
            }

            const scrollTarget = window.innerWidth > 768 ? phoneFrame : window;
            scrollTarget.addEventListener('scroll', () => {
                if (!ticking) {
                    requestAnimationFrame(update);
                    ticking = true;
                }
            }, {passive: true});

            // Also listen on window for mobile
            if (scrollTarget !== window) {
                window.addEventListener('scroll', () => {
                    if (!ticking) {
                        requestAnimationFrame(update);
                        ticking = true;
                    }
                }, {passive: true});
            }
        }

        /* ============================================================
   6. SCROLL TO TOP
   ============================================================ */
        scrollTopBtn.addEventListener('click', () => {
            if (window.innerWidth > 768) {
                phoneFrame.scrollTo({top: 0, behavior: 'smooth'});
            } else {
                window.scrollTo({top: 0, behavior: 'smooth'});
            }
        });

        /* ============================================================
   7. COUNTDOWN TIMER
   ============================================================ */
        let countdownInterval;

        function startCountdown() {
            if (!WEDDING_DATE) {
                const section = .countdown;
                if (section) section.style.display = 'none';
                return;
            }
            const boxes = $('#countdownBoxes');
            const passed = $('#countdownPassed');
            const days = $('#cdDays');
            const hours = $('#cdHours');
            const mins = $('#cdMins');
            const secs = $('#cdSecs');

            function update() {
                const now = new Date();
                const diff = WEDDING_DATE - now;

                if (diff <= 0) {
                    boxes.style.display = 'none';
                    passed.style.display = 'block';
                    clearInterval(countdownInterval);
                    return;
                }

                const d = Math.floor(diff / (1000 * 60 * 60 * 24));
                const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const s = Math.floor((diff % (1000 * 60)) / 1000);

                days.textContent = String(d).padStart(2, '0');
                hours.textContent = String(h).padStart(2, '0');
                mins.textContent = String(m).padStart(2, '0');
                secs.textContent = String(s).padStart(2, '0');
            }

            update();
            countdownInterval = setInterval(update, 1000);
        }

        /* ============================================================
   8. WISHES / GUESTBOOK
   ============================================================ */
        function addWishToUI(w) {
            const list = $('#wishesList');
            if (!list) return;
            const card = document.createElement('div');
            card.className = 'wish-card';
            const timeStr = w.time || (w.timestamp ? new Date(w.timestamp).toLocaleDateString('vi-VN') : 'Vá»«a xong');
            card.innerHTML = `
        <div class="wish-card__msg">"${escapeHtml(w.message)}"</div>
        <div class="wish-card__meta">
          <span class="wish-card__name">â€” ${escapeHtml(w.name || 'áº¨n danh')}</span>
          <span>ðŸ• ${escapeHtml(timeStr)}</span>
        </div>
      `;
            list.appendChild(card);
        }

        let allWishes = [];

        async function loadWishes() {
            allWishes = await API.getWishes();
            const list = $('#wishesList');
            if (!list) return;
            $$('.wish-card', list).forEach(c => c.remove());
            const oldMore = $('#wishLoadMore');
            if (oldMore) oldMore.remove();

            const toShow = allWishes.length === 0 ? SAMPLE_WISHES : allWishes;
            let shown = 0;

            function showNext() {
                toShow.slice(shown, shown + 5).forEach(w => addWishToUI(w));
                shown += 5;
                if (shown >= toShow.length) {
                    const btn = $('#wishLoadMore');
                    if (btn) btn.remove();
                }
            }

            showNext();

            if (toShow.length > 5) {
                const btn = document.createElement('a');
                btn.id = 'wishLoadMore';
                btn.className = 'wish-load-more';
                btn.textContent = t('wishes_load_more');
                btn.href = '#';
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    showNext();
                });
                list.after(btn);
            }
        }

        function initWishes() {
            const nameInput = $('#wishName');
            const msgInput = $('#wishMsg');
            const submitBtn = $('#wishSubmit');
            const form = $('.wishes__form');
            const success = $('#wishSuccess');
            const changeBtn = $('#wishChange');

            submitBtn.addEventListener('click', async () => {
                const name = nameInput.value.trim();
                const msg = msgInput.value.trim();
                if (!name || !msg) {
                    showToast(t('toast_wish_empty'));
                    return;
                }

                const id = currentGuest ? currentGuest.id : '';
                await API.submitWish({id, name, message: msg});
                addWishToUI({name, message: msg, timestamp: new Date().toISOString()});

                form.style.display = 'none';
                success.classList.add('visible');
                fireConfetti();
            });

            changeBtn.addEventListener('click', () => {
                success.classList.remove('visible');
                form.style.display = '';
            });

            // Hide form if already submitted
            if (currentGuest && currentGuest.wish) {
                form.style.display = 'none';
                success.classList.add('visible');
            }

            loadWishes();
        }

        /* ============================================================
   9. COPY BANK ACCOUNT
   ============================================================ */
        function initBankingToggle() {
            const btn = $('#bankingToggle');
            const cards = $('#bankingCards');
            if (!btn || !cards) return;
            btn.addEventListener('click', () => {
                const isOpen = cards.classList.toggle('open');
                btn.textContent = isOpen ? t('banking_toggle_hide') : t('banking_toggle');
                if (isOpen) {
                    setTimeout(() => {
                        btn.scrollIntoView({behavior: 'smooth', block: 'start'});
                    }, 100);
                }
            });
        }

        function initBankCopy() {
            $$('.bank-card__copy').forEach(btn => {
                btn.addEventListener('click', async () => {
                    const stk = btn.dataset.stk;
                    try {
                        await navigator.clipboard.writeText(stk);
                        btn.classList.add('copied');
                        btn.textContent = t('banking_copied');
                        showToast(t('banking_copied_toast'));
                        setTimeout(() => {
                            btn.classList.remove('copied');
                            btn.textContent = t('banking_copy');
                        }, 2000);
                    } catch {
                        // Fallback
                        const ta = document.createElement('textarea');
                        ta.value = stk;
                        document.body.appendChild(ta);
                        ta.select();
                        document.execCommand('copy');
                        document.body.removeChild(ta);
                        btn.classList.add('copied');
                        btn.textContent = t('banking_copied');
                        showToast(t('banking_copied_toast'));
                        setTimeout(() => {
                            btn.classList.remove('copied');
                            btn.textContent = t('banking_copy');
                        }, 2000);
                    }
                });
            });
        }

        /* ============================================================
   10. RSVP FORM
   ============================================================ */
        function initRSVP() {
            const form = $('#rsvpForm');
            const success = $('#rsvpSuccess');
            const nameInput = $('#rsvpName');
            const phoneInput = $('#rsvpPhone');
            const countEl = $('#rsvpCount');
            const minusBtn = $('#rsvpMinus');
            const plusBtn = $('#rsvpPlus');
            const submitBtn = $('#rsvpSubmit');
            const radios = $$('.rsvp__radio');
            let count = 1;
            let attending = 'yes';

            // Counter
            minusBtn.addEventListener('click', () => {
                const min = attending === 'no' ? 0 : 1;
                if (count > min) {
                    count--;
                    countEl.textContent = count;
                }
            });
            plusBtn.addEventListener('click', () => {
                if (count < 10) {
                    count++;
                    countEl.textContent = count;
                }
            });

            // Radio buttons
            radios.forEach(r => {
                r.addEventListener('click', () => {
                    radios.forEach(x => x.classList.remove('selected'));
                    r.classList.add('selected');
                    r.querySelector('input').checked = true;
                    attending = r.dataset.value;
                    if (attending === 'no') {
                        count = 0;
                        countEl.textContent = count;
                    } else if (count === 0) {
                        count = 1;
                        countEl.textContent = count;
                    }
                });
            });

            // Submit
            submitBtn.addEventListener('click', async () => {
                const name = nameInput.value.trim();
                if (!name) {
                    showToast(t('toast_rsvp_empty'));
                    return;
                }

                const id = currentGuest ? currentGuest.id : '';
                const rsvpData = {
                    id, name,
                    attend_wedding: attending === 'yes',
                    num_guests: count,
                    message: ''
                };
                await API.submitRSVP(rsvpData);

                form.style.display = 'none';
                success.classList.add('visible');
                fireConfetti();
                showToast(t('toast_rsvp_thanks'));
            });

            // Change button
            const changeBtn = $('#rsvpChange');
            changeBtn.addEventListener('click', () => {
                success.classList.remove('visible');
                form.style.display = '';
            });

            // Check if already submitted (from sheet data)
            if (currentGuest && currentGuest.attend_wedding) {
                form.style.display = 'none';
                success.classList.add('visible');
            }
        }

        /* ============================================================
   10b. RSVP POPUP DIALOG (scroll-triggered)
   ============================================================ */
        const RSVP_POPUP_DISMISSED_KEY = 'wedding_rsvp_popup_dismissed';

        function initRsvpPopup() {
            const popup = $('#rsvpPopup');
            const closeBtn = $('#rsvpPopupClose');
            const yesBtn = $('#rsvpPopupYes');
            const noBtn = $('#rsvpPopupNo');
            const laterBtn = $('#rsvpPopupLater');
            const backdrop = $('#rsvpPopupBackdrop');
            const eventsSection = $('[data-section="events"]');
            const rsvpSection = $('.rsvp');
            const rsvpForm = $('#rsvpForm');

            if (!popup || !eventsSection) return;
            if (rsvpSection && rsvpSection.style.display === 'none') return;
            if (currentGuest && currentGuest.attend_wedding) return;

            try {
                if (sessionStorage.getItem(RSVP_POPUP_DISMISSED_KEY) === '1') return;
            } catch (e) { /* ignore */ }

            let shown = false;

            function markDismissed() {
                try { sessionStorage.setItem(RSVP_POPUP_DISMISSED_KEY, '1'); } catch (e) { /* ignore */ }
            }

            function showPopup() {
                if (shown) return;
                shown = true;
                popup.classList.add('visible');
                popup.setAttribute('aria-hidden', 'false');
            }

            function hidePopup() {
                popup.classList.remove('visible');
                popup.setAttribute('aria-hidden', 'true');
                markDismissed();
            }

            function pickAndScroll(value) {
                const targetRadio = $$('.rsvp__radio').find(r => r.dataset.value === value);
                if (targetRadio) targetRadio.click();
                hidePopup();
                setTimeout(() => {
                    const scrollTarget = (rsvpForm && rsvpForm.style.display !== 'none') ? rsvpForm : rsvpSection;
                    if (scrollTarget && scrollTarget.scrollIntoView) {
                        scrollTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                    }
                }, 280);
            }

            yesBtn.addEventListener('click', () => pickAndScroll('yes'));
            noBtn.addEventListener('click', () => pickAndScroll('no'));
            closeBtn.addEventListener('click', hidePopup);
            laterBtn.addEventListener('click', hidePopup);
            backdrop.addEventListener('click', hidePopup);

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && popup.classList.contains('visible')) hidePopup();
            });

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
                        showPopup();
                        observer.unobserve(entry.target);
                    }
                });
            }, {threshold: 0, root: null});

            observer.observe(eventsSection);
        }

        /* ============================================================
   11. ALBUM LIGHTBOX
   ============================================================ */
        function initLightbox() {
            const lightbox = $('#lightbox');
            const closeBtn = $('#lightboxClose');
            const prevBtn = $('#lightboxPrev');
            const nextBtn = $('#lightboxNext');
            const content = $('#lightboxContent');
            const items = $$('.album__item');
            let currentIdx = 0;

            const albumImages = [
                'images/album/1.jpg',
                'images/album/2.jpg',
                'images/album/3.jpg',
                'images/album/4.jpg',
                'images/album/5.jpg',
                'images/album/6.jpg',
                'images/album/7.jpg',
                'images/album/8.jpg',
            ];

            function showPhoto(idx) {
                currentIdx = idx;
                const src = albumImages[idx] || albumImages[0];
                content.style.background = '#000';
                content.innerHTML = `<img src="${src}" alt="áº¢nh cÆ°á»›i ${idx + 1}" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:8px">`;
            }

            items.forEach(item => {
                item.addEventListener('click', () => {
                    const idx = parseInt(item.dataset.album, 10);
                    showPhoto(idx);
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                });
            });

            closeBtn.addEventListener('click', closeLightbox);
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) closeLightbox();
            });

            prevBtn.addEventListener('click', () => {
                showPhoto((currentIdx - 1 + albumImages.length) % albumImages.length);
            });
            nextBtn.addEventListener('click', () => {
                showPhoto((currentIdx + 1) % albumImages.length);
            });

            function closeLightbox() {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (!lightbox.classList.contains('active')) return;
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') prevBtn.click();
                if (e.key === 'ArrowRight') nextBtn.click();
            });

            // Swipe support
            let touchStartX = 0;
            lightbox.addEventListener('touchstart', (e) => {
                touchStartX = e.touches[0].clientX;
            }, {passive: true});
            lightbox.addEventListener('touchend', (e) => {
                const diff = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(diff) > 50) {
                    diff > 0 ? prevBtn.click() : nextBtn.click();
                }
            }, {passive: true});
        }

        /* ============================================================
   12. CONFETTI
   ============================================================ */
        function fireConfetti() {
            const canvas = $('#confettiCanvas');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const colors = ['#FFD700', '#DC143C', '#FF69B4', '#FF1493', '#B22222', '#FFB6C1', '#FFA500', '#FFFFFF'];
            const pieces = [];

            for (let i = 0; i < 80; i++) {
                pieces.push({
                    x: canvas.width / 2 + (Math.random() - 0.5) * canvas.width * 0.5,
                    y: canvas.height * 0.3,
                    vx: (Math.random() - 0.5) * 12,
                    vy: -(Math.random() * 8 + 4),
                    w: Math.random() * 8 + 4,
                    h: Math.random() * 6 + 3,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    rotation: Math.random() * 360,
                    rotSpeed: (Math.random() - 0.5) * 10,
                    gravity: 0.15 + Math.random() * 0.1,
                    opacity: 1
                });
            }

            let frame = 0;

            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                let active = false;

                pieces.forEach(p => {
                    p.vy += p.gravity;
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vx *= 0.99;
                    p.rotation += p.rotSpeed;
                    if (frame > 40) p.opacity -= 0.01;

                    if (p.opacity > 0 && p.y < canvas.height + 20) {
                        active = true;
                        ctx.save();
                        ctx.translate(p.x, p.y);
                        ctx.rotate(p.rotation * Math.PI / 180);
                        ctx.globalAlpha = Math.max(0, p.opacity);
                        ctx.fillStyle = p.color;
                        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                        ctx.restore();
                    }
                });

                frame++;
                if (active && frame < 200) {
                    requestAnimationFrame(animate);
                } else {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                }
            }

            animate();
        }

        /* ============================================================
   14. TOAST NOTIFICATION
   ============================================================ */
        let toastTimer;

        function showToast(msg) {
            clearTimeout(toastTimer);
            toast.textContent = msg;
            toast.classList.add('visible');
            toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
        }

        /* ============================================================
   15. UTILITY
   ============================================================ */
        function escapeHtml(str) {
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML;
        }

        /* ============================================================
   INIT
   ============================================================ */
        initPersonalization().then(ok => {
            if (!ok) return;
            initParticles();
            initPetals();
            initScrollAnimations();
            initScrollProgress();
            initWishes();
            initBankingToggle();
            initBankCopy();
            initRSVP();
            initRsvpPopup();
            initLightbox();
        });

    })();


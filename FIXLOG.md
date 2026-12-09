# Nhat ky sua (KHONG sua lai cac muc "on dinh" tru khi co log chung minh sai)
## !!! DANH SACH KHOA - KHONG DUOC DONG VAO KHI USER CHUA NOI (user chot 08/12 10:37) !!!
- MOBILE - Mo goi manh: ham goiMoRun = NGUYEN BAN 1.0.84 (commit ef83aca), da tra ve o 1.0.90. Chi duoc sua khi user yeu cau ro.
- MOBILE - Lay goi manh trong Lo ren (mailPackFragments) + Gui thu (mailRunOnce, mailSelectedList, mailListAdded, mailFindConfirm, mailHandleConfirm): = ban 1.0.80 (commit 81f1aae).
- MOBILE - Mua do Bang + Cong hien (muaVatPhamBangHoi): logic doc the/nut nhu 07/12; moi them cho PC phai chan isPcUi().
- MOBILE - Gui thu / hong bao / party / Discord / CS-phai: da duyet.
- QUY TAC: user chua yeu cau sua mobile thi KHONG sua duong chay mobile. Sua cho PC: dat ngoai cac ham tren hoac chan bang isPcUi() (co >=5 button.vn-n21 dang hien) sao cho mobile chay y nguyen. Truoc khi push: so sanh cac ham khoa voi commit da chot (python tach ham + difflib) - khong duoc co dong thay doi chay tren mobile.
- User bao 'test ok' muc nao (mobile/PC) -> them ngay vao danh sach khoa nay kem ban + commit.

## On dinh - da chay tot tren mobile
- Mua do Bang (muaVatPhamBangHoi) + Cong hien: mobile OK (user xac nhan 07/12). Chi moi noi thoi gian cho (4s) + fallback; KHONG doi logic doc the/nut.
- Gui thu / mo goi / hong bao / party invite / Discord / CS-phai: da duyet, khong dong.
- MO GOI MANH (goiMoRun: mo Hanh trang tab inv, 'Mo rong' ruong, trang da mo khoa, nhan dien anh o, chi bam 'Mo goi'): user XAC NHAN TEST OK tren MOBILE 08/12 00:45 (ban 1.0.62-1.0.75); XAC NHAN LAI 08/12 06:22 voi ban 1.0.84 (quet du 240 o: ruong chinh + 3 trang mo rong). DONG LAI - KHONG SUA nua. PC: dang cho test (1.0.83 luoi theo hinh dang + cua so Mo rong ruong rieng).
- LAY GOI MANH TRONG LO REN (mailPackFragments: Lo Hoang Kim -> dong goi manh truoc khi gui thu): user XAC NHAN TEST OK tren MOBILE 08/12 01:38 (ban 1.0.80). DONG LAI - KHONG SUA nua. PC chua test.
- GUI THU (chon toi 10 mon/thu theo danh sach 'Dang chon', bam xac nhan hop dai, KNB): user XAC NHAN TEST OK tren MOBILE 08/12 01:53 (ban 1.0.80). DONG LAI - KHONG SUA nua. PC chua test.
## Da sua 1.0.32 (vlmauto-158) - can theo doi log
- Mo goi manh: chi bam "Mo goi" (game loi "Mo tat ca").
- DT 0/40 bi coi "xong": dtConfirmedZero khong chot khi ldt=0 nhung today<max va con mua duoc KTC.
- PLD: KHONG danh dau xong luc len thuyen; chi xong khi game bao het luot 2 lan hoac API pldCon<=0. Log [PLD].
- Sat Thu: giu tran 12 phut (truoc 6) sau lan tieu Lenh Bai cuoi.
- PC main.js: ep visibility/focus + danh thuc nen 20s (chua xac nhan).
## Quy tac
- Moi thay doi: ghi vao day, bump version, node --check.
- User bao 'test ok' tren mobile/PC cho muc nao -> GHI NGAY vao muc 'On dinh' o tren (ghi ro mobile/PC + ngay + ban) va KHONG dong toi muc do nua.

## 1.0.33 (vlmauto-159)
- Thu tu theo user: Da Tau -> Pho Ban -> Phong Lang Do -> Sat Thu -> Thap. Moi hoat dong: mua lenh (KTC/Bang cho DT, muaLb cho ST khi LB=0) roi moi lam.
- Ket thuc tran Sat Thu/Boss HK = dong thong bao 'Ha boss' cua game (da co san qua installSysLogWatcher, KHONG viet lai).

## 1.0.34 (vlmauto-160)
- PLD: so chuyen con doc tu tab Nhiem vu (giam dan) la nguon chinh (A.pldUi); xac nhan giam sau khi bam Len thuyen. API chi la du phong.
- ST: chi nha giu tran khi dong ha-boss co chu 'boss' hoac 'sat thu'; log [ST] Dong thong bao ha boss.

## 1.0.35 (vlmauto-161)
- Them Boss Tuan (cfg bossTuan, mac dinh TAT): bossTuanTick; Nhiem vu->Boss tuan->Khieu chien; dung khi hang S hoac luot=0 roi Nhan ruong tuan; xong 1 lan/tuan (localStorage, tuan bat dau Thu Hai GMT+7). Chi chay khi cac hoat dong ngay xong (A.dailyDoneNow). Log [BossTuan].

## 1.0.36 (vlmauto-162)
- Boss Tuan: danh toi da 2 luot (de luot cuoi cho user tu set do); S -> nhan ruong, con 1 luot ma chua S -> dung, KHONG nhan ruong, bao chuong. Nut 'Danh ngay' (cfg bossTuanNowAt) bo qua dieu kien 'hoat dong ngay xong'.

## 1.0.37 (vlmauto-163)
- Boss Tuan: doc hang tu 4 the S/A/B/C (the co khung vang / the khac kieu duy nhat) ngoai dong 'Hang tuan'. Log [BossTuan] The hang.

## PC main.js (p:save)
- LOI GOC acc loan tren PC: p:save day lai cfg (setCfg imm=true -> xoa cooldown, cfgSeq++, tick ngay) cho TAT CA acc moi lan luu. Nay chi day cho acc doi cfg. KHONG dua lai pushCfg-all.

## PC panel.js (07/12, sau 1.0.37)
- LOI: bang dieu khien PC trang, loi 'reading discord' (dong 569) + 'reading accounts' (dong 64). Doan khoi tao o Discord doc S.config TRUOC khi refresh() tai du lieu -> nem loi, dung ca DOMContentLoaded nen khong bao gio tai cau hinh. Sua: chi dien o Discord sau refresh() (window.__dcFill, 1 lan), dcSaveCfg bo qua khi chua co S.config. KHONG doc S.config truc tiep trong DOMContentLoaded.

## 1.0.38 (vlmauto-164)
- Boss Tuan KHONG chay (ca 'Danh ngay'): bossTuanTick chi duoc goi trong khoi !inBusyZone (ngoai Thap/Pho Ban/Sat Thu/chet), ma acc gan nhu luon o cac vung do (xong hoat dong ngay thi khoa o Thap). Sua: goi bossTuanTick TRUOC khoi inBusyZone; trong ham chi cho khi chet/danh Sat Thu, Pho Ban chi chen ngang khi 'Danh ngay'; Thap van danh. Log [BossTuan] Cho danh ngay. Khong chuyen che do giua tran ca khi chi bam 'Danh ngay' (A.btForce).
- Mo goi manh: logic da chi bam 'Mo goi' tu 1.0.32; nay sua nhan o tich mobile + PC (bo chu 'Mo tat ca').

## PC: nut cap nhat (07/12, sau 1.0.38)
- main.js: checkUpdate (15s sau khi mo, roi moi 15 phut) chi BAO co ban moi (state available + 1 thong bao chuong i=-1, khong gui Discord), KHONG tu tai ngam nua. Bam 'Cap nhat ngay' -> downloadAndApply: tai co % tien do -> tu khoi dong lai (applyUpdate giu nguyen file .bat). p:updApply = downloadAndApply.
- panel.js renderUpd: o #updBox luon hien 'Ban PC build N' + nut 'Kiem tra cap nhat'; co ban moi thi o xanh nhap nhay + nut 'Cap nhat ngay'. Thong bao i<0 hien ten 'Ung dung'. style.css: .updbox.idle/.new.

## 1.0.39 (vlmauto-165)
- Boss Tuan CHI danh duoc o che do Luyen Cong (user xac nhan: Thap/hoat dong khac khong hien nut Khieu chien; log 'Khong mo duoc bang Nhiem vu' khi o Thap). Ham che do: btWantNow(dailyDone) (bam Danh ngay chua xu ly / A.btForce, hoac bossTuan + xong hoat dong ngay + tuan chua xong) -> switchMode('farm') va giu o Luyen Cong (dat truoc khoi Boss Hoang Kim, nhuong khi dang khung Boss HK). bossTuanTick chi danh khi da o Luyen Cong (log 'Cho ve Luyen Cong'), cho khi chet/Sat Thu.
- btFail: loi 3 lan lien tiep (khong mo bang, khong thay muc/nut, khong doc luot) -> tam dung 30 phut + bao chuong, de acc khong ket o Luyen Cong. Bam Danh ngay xoa tam dung.

## 1.0.40 (vlmauto-166)
- Luu cau hinh KHONG quet lai tat ca nua: setCfg(j,t,imm,full). Khi auto dang BAT va nguoi dung Luu (imm, full!==true): so sanh cfg cu/moi, chi xoa cooldown cua muc doi (CFG_COOL_MAP), giu A.cool cua viec khac. Chi tang cfgSeq (ngat vong, tinh lai che do) khi doi khoa che do (CFG_MODE_KEYS: dt,pb,st,pld,thap*,afterDaily*,farmMap,ldtMua,lbMua). Log '[Auto] Luu thay doi: ...' / 'Luu: khong co thay doi'.
- Van quet day du (A.cool={}, cfgSeq++, 'Luu & quet ngay'): bat auto lan dau / tu tat->bat, onMidnight000000, onNewVnDay (full=true).
- onSweep7Min (mobile, 7p): setCfg(...,'sweep') = ap dung phan doi, im lang; cac cooldown can doi chieu (mode_*, select_map, ldt, lb, qua) van xoa rieng nhu cu. Truoc day moi 7p xoa sach cooldown.
- Da test Playwright voi script that: khong doi / doi bossTuan / doi khan / doi thap / sweep / bat lai.

## 1.0.41 (vlmauto-167)
- Chan doan loi PC: Tong quan bao 'Lam nhiem vu Da Tau 0/40' (x.mode = du lieu game I.mode) nhung trong game van Luyen Cong. Them log [CheDo]: 'Lech: du lieu game=X | nut tren man hinh=Y' (info(), khi doi), 'Khong doc duoc nut Che do' (10p/lan), va sau moi lan doi qua API: 'Doi sang X qua API: ok | nut tren man hinh sau khi doi: ...'. CHUA sua logic doi che do - cho log.
- PC: hien so phien ban 'v<versionName> · build <run> · auto <SCRIPT_VER>' duoi ten app + tieu de cua so (extract.js ghi appVer vao gen/meta.json tu app/build.gradle.kts; p:state tra appVer, build).
- PC cap nhat: truoc khi thoat ghi userData/reopen-after-update.json (acc dang mo); mo lai app thi restoreReopen tu mo lai cac acc do (cach 3s, chi neu file < 15 phut). File .bat: thay file loi van mo lai ban cu.

## 1.0.42 (vlmauto-168)
- SUA LOI 1.0.40: A.cfg khoi tao san bang CFG0 (on=true) nen lan setCfg dau tien khi nap script bi coi la 'Luu' -> chi ap dung partial, bo qua khoi dong day du (log 'Luu thay doi: bangPd, bangCh, bangChKnb' tu xuat hien). Nay partial chi khi A.cfgInited (dat o cuoi lan setCfg dau). So sanh cfg sau khi chuan hoa (thapAfterMode, thapNeDonStyle) va coi undefined/false/0/'' nhu nhau.
- Game bao 'chua vao game' (info that bai, A.infoWhy): tick dung o dau (log '[Auto] Game bao chua vao game... tam cho', 1p/lan), khong mua KTC/quet viec theo so lieu gia DT 0/200 lenh 0 (log PC 09:56 khi game lag).
- Da test Playwright: khoi dong = 'Luu & quet ngay'; luu y nguyen = khong doi; doi khan; doi thap (cfgSeq+1).

## 1.0.43 (vlmauto-169)
- Boss Tuan mobile 'Khong mo duoc bang Nhiem vu': bang Nhiem vu la KHUNG trong trang (thanh duoi), khong phai #modal. Nay mo nhu startBoatTrip: findGameNavButton('quest') (+ nut '...' neu can), tim khung t-quest/p-quest/... hoac muc 'Boss tuan · Boss HK' bat ky (ca div gan su kien), bam muc, cho nut Khieu chien, cuon toi (uiScrollTo) roi bam; xong quay lai tab cu (prevTabBt).
- LOI CU doc so lieu: uiNorm xoa '/' nen regex 'luot con N/M' KHONG BAO GIO khop; va 'Hang tuan —' (chua co hang) bi doc nham chu S cua o phan thuong -> coi la dat S. Nay doc tren noAccent(textContent) giu '/' va '—'.
- Khieu chien / Nhan ruong tuan: bam DUNG 1 lan bang el.click() (uiClick/dispatchRealUiClick gui ~3 su kien click, test mock dem duoc 3).
- Test Playwright mock khung Nhiem vu: 3/3 chua hang -> Khieu chien 1 lan + quay lai tab; 1/3 hang A -> dung, khong nhan ruong.

## 1.0.44 (vlmauto-170)
- Doc so luot tu bang Nhiem vu (nvScanTick, goi ngay sau bossTuanTick, 20p/lan, khong khi chet/Sat Thu/dang di thuyen/danh Boss Tuan/nguoi dung dang thao tac). Game chi hien chi tiet khi BAM vao ten muc, nen bam lan luot: Da Tau ('Hom nay A/B', 'Het nhiem vu hom nay', 'Lenh Bai Da Tau: co X · da dung Y/Z'), Pho ban (dem nut 'Het luot' / nut Vao), Di thuyen ('Chuyen con hom nay N/M'), Sat Thu (chi log doan co so, chua biet mau). Xong quay lai tab cu. Luu A.nvUi; log '[NV] Bang Nhiem vu: ...' khi doi.
- Dung ket qua: Di thuyen -> A.pldUi (nguon chinh san co). Pho ban: tat ca 'Het luot' va khong co nut Vao -> dayAdd pbx (chi chieu xong). Da Tau: neu A.nvUi con moi (<25p) thi dtConfirmedZero = (Het nhiem vu hom nay && khong con Lenh Bai && khong mua them duoc); con nhiem vu -> khong coi xong du API bao du (log '[DT] Theo bang Nhiem vu: ...').
- textContent dinh lien chu so ('1348Hom nay'): regex khong dung \b. Test Playwright mock theo anh user: het/con cho DT, PB, thuyen; test Boss Tuan 1.0.43 van dat.

## 1.0.45 (vlmauto-171)
- User hoi 'khong tich mo goi ma van lam': goiMoTick van quet tui vi hbMo (Hong bao) BAT; mo goi manh da theo wantGoi tu truoc. Chi sua log [MoTui] ghi ro 'mo goi manh BAT/TAT, hong bao BAT/TAT'.

## PC: do FPS that (07/12, buoc 3.1 trong DOI_CHIEU_MOBILE_PC.md) - CHI DO, KHONG DOI CACH CHAY
- main.js: METER_JS nap luc dom-ready (va nap lai neu thieu): dem khung hinh bang requestAnimationFrame GOC (window.__vlmRaf, truoc bo gioi han FPS) + nhip setInterval 1s. sampleMeter 5s/lan: tinh khung/giay + nhip hen gio/giay, trang thai: dang xem / chay nen / an game / cua so thu nho. Ghi Nhat ky '[Do FPS] <trang thai>: ve N khung/giay | nhip hen gio X/giay' khi doi trang thai (sau 1 chu ky on dinh) hoac 2 phut/lan.
- Tab Hieu nang: cot 'Khung hinh that' (do <3, cam <10).
- Muc dich: xac nhan nghi van tab nen (dat ngoai cua so) / cua so thu nho bi dung ve -> nhan vat dung im. Doi so do cua user roi moi sua.

## PC: man game den khong dang nhap (07/12 11:34, build 65)
- User bao build 65: tab Game den, khong hien dang nhap, nhat ky chi co 'Da mo game'. Chua tim duoc loi truc tiep trong thay doi do FPS; de loai tru: KHONG nap METER_JS luc dom-ready nua, chi nap trong sampleMeter khi trang da co window.__vlmAuto va readyState complete (sau khi vao game). Neu van den -> nguyen nhan khac (may chu game / mang).

## 1.0.46 (vlmauto-172) + PC (07/12 chieu)
- So do FPS that (build 66): acc nen luc dau 57-60 roi tut con 1 khung/giay; cua so thu nho 0-1 khung/giay (ca nhip hen gio = 0 lan dau); an game 30. 14:33 'Da Tau khong tien trien 8p' dung luc acc chinh 1 khung/giay -> nhan vat dung vi KHONG DUOC VE.
- LOI KHOA THAP: Da Tau tam bo qua 15p (dt_stall_skip) -> dtCon=false -> vao Thap -> towerQuietDay bi dat -> khoa Thap CA NGAY, khong quay lai Da Tau. Sua: khong dat towerQuietDay khi dtStalled30m.
- Script: installRafCounter boc requestAnimationFrame cua game (KHONG tu xin them khung) + renderFpsNow(); dang Da Tau ma game < 4 khung/giay -> KHONG tinh la ket (reset dtQuestSince), log '[DT] Game gan nhu khong duoc ve'. Game khong dung rAF -> -1, bo qua.
- [NV] Khong thay icon Nhiem vu: 30p bao 1 lan (PC chua tim duoc icon, can anh giao dien PC). [BossLog]: moi dong chi ghi 1 lan (A.bossDiagSeen).
- PC main.js: them disable-features=CalculateNativeWinOcclusion (ca nhanh lowRam vi dong sau ghi de). Thu nho gia: panel.on('minimize') -> trong suot + dat ra -32000 + giu nut taskbar + blur; bam taskbar (focus sau 800ms, hoac minimize lan nua) -> pseudoRestore. config.hide.minKeepRun=false de tat. meterState 'thunho' theo pseudoMin. setHidden tra cua so ve truoc.

## 1.0.47 (vlmauto-173)
- Acc cap 17 (log PC 14:41-14:50): 'Xong hoat dong -> Chuyen Leo Thap' lap 15-30s/lan, '[CheDo] Lech: du lieu game=farm | nut tren man hinh=tower' -> game khong cho vao Thap (chua du cap?) nhung nut doi chu. Sua: dem A.towerTries; 3 lan/5p ma I.mode van khong la tower -> A.towerBlockUntil 30p, o Luyen Cong (log '[Thap] Da chuyen Leo Thap 3 lan...'). Vao Thap that (inTowerRightNow / I.mode=tower) thi xoa dem. Khong ap dung Chi Leo Thap (forceOnlyTower).
- [Phai] Khong thay mon phai: them ten ngan (Thien Vuong, Ngu Doc, Thuy Yen, Thien Nhan, Nga Mi...) + 'Vo Mon Phai' (chua vao phai). Doc tab Thuoc Tinh chua du thi BAM tab 'Trang Bi' roi doc them (user: phai bam tab moi hien).

## 1.0.48 (vlmauto-174)
- PC (man hinh ngang): thanh icon duoi (button.vn-n21) KHONG co chu. findGameNavButton (Nhiem vu / Bang hoi / Hanh trang, dung boi nvScan, Boss Tuan, Di thuyen...) truoc day khong dung uiFindNavIcon -> nay thu uiFindNavIcon truoc. uiFindNavIcon: data-n -> data-tip/title/aria-label -> neu van khong co: xep icon theo vi tri trai->phai, chon theo THU TU ban dien thoai UI_NAV_ORDER (Nhan vat, Hanh trang, Vo cong, Lo ren, Nhiem vu, To doi, Bang hoi, He thong), canh theo icon Lo ren (data-n=lr) neu co. Log '[Nav] ... chon icon thu N' 30p/lan. '[NV] Khong thay icon' kem uiNavBarDiag (data-n:tip cac icon).
- Test mock: PC khong chu (co/khong lr), co data-tip -> dung icon; mobile nv/bt van dat.

## PC hotfix sau build 68 (07/12 15:19)
- User: build 68 chay duoc mot luc roi CA CUA SO TRANG XOA (ca bang dieu khien lan game). Build 66 on. Khac biet PC 66->68: thu nho gia + disable-features=CalculateNativeWinOcclusion. Go ca hai ve nhu build 66: bo switch; thu nho gia chi chay khi config.hide.minKeepRun === true (mac dinh TAT).
- Them chan doan: panel render-process-gone -> log + tu reload; unresponsive/responsive -> log; app child-process-gone (GPU...) -> log. Lan sau trang xoa se co dong log nguyen nhan.
- Script 1.0.48 giu nguyen (khong lien quan cua so PC).

## PC: thu nho -> khay he thong (07/12 15:25)
- User xac nhan: trang xoa xay ra khi thu nho xuong taskbar vai phut roi mo lai (build 67-68, 'thu nho gia'). Da BO han code thu nho gia (pseudoMin/pseudoRestore).
- Thay bang: panel.on('minimize') -> luu getNormalBounds, opacity 0, restore, setHidden(true, true) = che do 'An game' san co (do 30 khung/giay, on dinh) + bieu tuong khay; ep kieu khay ke ca khi hide.mode='dim' (minTrayMode). Hien lai: bam bieu tuong khay / phim tat (setHidden(false)). Tat bang config.hide.minToTray=false. meterState 'thunho' khi minTrayMode && hidden. setHidden bo qua kiem tra hotkey khi den tu thu nho (da co khay de hien lai).

## 1.0.49 (vlmauto-175) + PC
- So do (log 15:24-15:33, build 69-70): acc nen luc dau 50 khung/giay roi tut 1; AN GAME cung 1 (ca 2 acc, 6 phut); hien lai van 1. Acc DANG XEM (nam trong cua so) luon du. => Nguyen nhan: acc nen bi dat HOAN TOAN ngoai cua so (x=-(rong+400)) -> Chromium ha con ~1 khung/giay sau vai phut.
- PC applyLayout: acc nen dat tai (cw-1, ch-1) cua noi dung cua so -> DUNG 1 diem anh nam trong goc duoi-phai (gan nhu khong thay), de van duoc coi la dang hien. An game (cua so -32000, opacity 0) van giu toa do trong cua so. panel resize/maximize/unmaximize -> applyLayout (150ms).
- [Phai] PC: bang Nhan vat la cua so noi, khong phai #modal -> charRoot(): #modal, hoac div nho nhat co 'Tiem nang' + 'Suc manh'/'Thuoc tinh' (bo qua khung chat). Test mock PC: chon icon thu 1 theo thu tu, doc 'Vo Mon Phai', khong lan ten phai trong chat.

## 1.0.50 (vlmauto-176)
- Ten nhan vat + CS: telemetry x.ten (A.st.ten) va x.phai du phong A.st.phaiTen; PC hien ten trong game o thanh ben (lvText) va cot Tai khoan o Tong quan. CS: doc tu du lieu game neu co khoa (cs/csn/chuyenSinh/csCap/csLv o A.st hoac info) hoac tu bang Nhan vat ('CS n') -> A.csLv + window.__vlmCsLv. Log 1 lan '[CS] Chan doan: ...' liet ke khoa cua st de tim dung khoa CS.
- Mobile: script giam sat (GameScriptInjector) noi ' · CS n' vao chuoi phai khi co (stp.cs/... hoac window.__vlmCsLv) -> thanh ben hien 'Phai: X · CS n | Cap ...' (khong doi model Kotlin).
- 'Luu: khong co thay doi' toi da 1 lan/phut (PC nap lai script lien tuc sau khi tai lai game).
- Boss Tuan mobile bao 'Khong mo duoc bang Nhiem vu' (15:12, 15:44): cau bao nay CHI co o ban 1.0.39-1.0.42 -> may (Redfinger) dang chay ban cu, can cap nhat app; ban moi (1.0.43+) da sua mo bang Nhiem vu dang khung.

## 1.0.51 (vlmauto-177)
- Mo goi manh 'tich roi nhung khong mo' (chua co log): them log '[MoTui] O N la goi manh nhung khong thay nut "Mo goi". Nut dang thay: ...' (10p/lan) de biet nut that cua game. CFG_COOL_MAP: doi goiMo/hbMo -> xoa cooldown goi_mo (tich la quet tui ngay, khong cho 15p).
- Boss Tuan mobile bao 'khong mo duoc bang Nhiem vu': cau chu cua ban 1.0.39-1.0.42 -> dien thoai user dang ban cu, 1.0.43+ da sua cach mo bang. Chi can cap nhat.

## PC: trang xoa sau khi an + mat mang (07/12 16:26)
- User: an game, PC mat mang vai lan -> hien lai bi trang xoa nhu loi cu. Chua co log nguyen nhan (cho dong 'bi sap' / 'khong phan hoi'). Giam nhe: repaintAll() = invalidate bang dieu khien + moi acc, nhich kich thuoc cua so 1px roi tra lai (khi khong phong to), applyLayout. Goi khi hien lai (setHidden(false), sau 350ms) va 1.5s sau khi tien trinh GPU sap (neu dang hien).

## 1.0.52 (vlmauto-178)
- Mo goi manh van khong mo (log mobile 16:31: 'Quet 60 o (mo goi manh BAT, hong bao TAT): ... 0 o goi, 9 o co popup', KHONG co dong 'khong thay nut Mo goi') -> khung goi manh khong nam trong #modal (uiModalRoot). Sua: neu khong thay 'Mo goi' trong #modal thi tim 'Mo goi' o ca trang, leo len cha (<=6) xem co chu 'manh'+'goi' -> coi la o goi manh; vong lap bam tiep cung tim ngoai #modal. Khong phai loi cheo voi Hong bao (hbMo TAT van khong mo).
- Chan doan: neu bat mo goi ma khong nhan ra goi nao -> log '[MoTui] Khong nhan ra goi manh. Khung da gap: oN: <chu> [nut]' (toi da 5 khung).
- Test mock: khung noi ngoai #modal, bam Mo goi (khong bam Mo tat ca) toi khi het goi.

## 1.0.53 (vlmauto-179)
- Anh user: khung goi manh = #modal, chu o #mBody ('Goi 1 Manh ... mo goi de nhan lai manh. Dang co: 26 manh nay'), NUT o ngoai #mBody (Mo goi / Mo tat ca (51 goi) / Cho / Thu / Khoe). uiModalRoot tra #mBody nen truoc 1.0.52 khong bao gio thay nut 'Mo goi' -> 1.0.52 da tim ca trang. Tui co NHIEU TRANG (nut 1/2/3 tren luoi): nay quet het trang hien tai roi bam trang ke (findPageBtn: o chu so don, <=70x60, gan luoi, khong nam trong luoi), toi da 6 trang. Log '[MoTui] Quet N o / P trang ...'.
- Test mock giong game (nut ngoai mBody, 3 trang, goi o trang 1+2): mo het 6 goi, 0 lan bam 'Mo tat ca'.

## 1.0.54 (vlmauto-180)
- Boss Tuan: sau khi nhan, nut doi thanh 'Da nhan ruong tuan' (anh user). Truoc day btClaimBtn khop ca nut nay ('nhan ruong tuan') nhu nut toi -> neu chua S va con luot van co the khieu chien tiep. Nay: thay nut bat dau 'da nhan ruong' -> btSetDone, bo qua, log '[BossTuan] Nut "Da nhan ruong tuan" -> ... bo qua'. Test: nut 'Nhan ruong tuan' -> khieu chien; 'Da nhan ruong tuan' -> khong danh.

## 1.0.55 (vlmauto-181)
- User bat CHI Leo Thap (thapNeDon) + Sat Thu: chay 1 tran ST roi dang danh do nhay vao Thap. Nguyen nhan: forceOnlyTower -> want luon 'tower', bo qua stCon; ST chi chay nho game tu goi (Tro thu), ke ca giua 2 dot I.sat=false la bi keo ve Thap. Sua: forceOnlyTower && stCon (con Lenh Bai) -> want 'quest' (chay Sat Thu truoc), het Lenh Bai -> 'tower'. Giu tran ST (satDropAt/satKillAt) giu nguyen. Log '[ST] Chi Leo Thap + Sat Thu: con N Lenh Bai -> chay Sat Thu truoc...' 10p/lan.
- Thu tu khi KHONG chi Leo Thap (khong doi): Da Tau -> Pho Ban -> Phong Lang Do / Sat Thu -> (sau hoat dong) Luyen Cong / Leo Thap.

## 1.0.56 (vlmauto-182)
- User chot: 'CHI Leo Thap' = chi Thap, bo qua MOI hoat dong (ke ca Sat Thu); bo tich moi lam hoat dong roi vao Thap. GO thay doi 1.0.55 (want luon 'tower' khi forceOnlyTower).
- Nguyen nhan dang o Thap bi keo di danh Sat Thu: troThu() return som khi thapNeDon nen KHONG tat Tro thu da bat truoc do -> game tu goi Sat Thu / tu lam Da Tau. Nay: thapNeDon + (autoSt || dt.auto || autoLdt) -> api troThu tat het (dt/ldt/st), 2p/lan, log '[Thap] CHI Leo Thap: yeu cau game TAT Tro thu ...'. muaLb bo qua khi thapNeDon. Boss Tuan tu dong bo qua khi thapNeDon (btWantNow + bossTuanTick); bam 'Danh ngay' van danh. Tran Sat Thu dang danh do van giu toi khi ha boss (satDropAt) roi moi ve Thap.

## 1.0.57 (vlmauto-183)
- Tui do (anh user): luoi chinh (vd 210/240) + nut 'Mo rong' -> hien phan 'Mo rong ruong' voi trang 1/2/3 va luoi rieng (goi manh hay nam o day). Trang CHUA MUA co icon khoa; bam vao hien 'Ruong N: +60 o / Mo voi 200 KNB'. Thay cach chuyen trang cua 1.0.53: quet luoi chinh -> bam 'Mo rong' -> findExtRoot (khung co chu 'Mo rong ruong') -> extPageBtns: nut chu so, bo qua trang khoa (chu dai hon 1 ky tu / co 🔒 / class|html co lock) -> lan luot bam tung trang da mo khoa, quet luoi trong khung do (scanRoot). An toan: neu thay nut 'Mo voi' thi dung, KHONG bao gio bam mua ruong. Log '[MoTui] Ruong mo rong: bo qua trang chua mo khoa N'.
- Test mock: tui chinh 1 goi + ruong trang 1-2 co 6 goi + trang 3 khoa -> mo 7/7, 0 lan 'Mo tat ca', 0 lan mua ruong.

## 1.0.58 (vlmauto-184)
- 'Mo rong' la nut bat/tat: da mo san thi KHONG bam (findExtRoot truoc); bam xong ma khong thay 'Mo rong ruong' -> bam lai 1 lan nua (lan dau co the vua dong lai). Bam bang el.click() (1 lan) thay uiClick (gui ~3 click -> co the bat/tat lien tuc). Test mock nut bat/tat: dang dong / da mo san -> deu mo 7/7 goi.
## 1.0.59 (vlmauto-185)
- Mo goi manh: nut "Mo rong" o tui do co the la div/span (khong phai <button>) -> findMoRongBtn tim moi phan tu co chu dung "mo rong"; khong thay thi ghi log "[MoTui] Khong thay nut Mo rong".
- Sat Thu: dong "ha boss" trong chat he thong bi doc lai khi khung chat ve lai -> bo qua dong trung trong 90s (A.stKillSeen).
- Ghi chu PC (log 07/12 17:4x, vlmauto-183): khi an app (khay) game chi ve 1 khung/giay -> DT bao "khong tinh ket". Phan PC do phien song song xu ly.
## 1.0.60 (vlmauto-186)
- Log mobile 17:58 (1.0.59): van 'Khong thay nut Mo rong'. Tim rong hon: moi phan tu (ke ca icon co title/data-tip) co chu BAT DAU 'mo rong' (<=20 ky tu, vd '+ Mo rong', 'Mo rong ▾'), phan tu an thi cuon toi. Khong thay -> log kem chan doan: moi cho co chu 'rong' (the, kich thuoc, an/hien) + cac nhan quanh luoi tui.
- Nhan dien bang ANH o (y user): nho anh cua o goi manh / ruong ngua (cung anh) va hong bao vao localStorage vlm_tui_img (+ A.tuiImg). Da biet anh va da quet day du hom nay -> chi bam o co anh do (bo qua o khac). Moi ngay (GMT+7) quet day du 1 lan de bat anh moi. Log cuoi: 'nhan anh: bo qua N o khac anh' / 'quet day du, anh goi/ruong: ...'.
- Test mock: nut 'Mo rong' dang div co icon '+' -> mo 7/7; lan 2 bo qua 12 o khac anh, van mo 7/7, 0 lan Mo tat ca, 0 lan mua ruong.
## 1.0.61 (vlmauto-187)
- Log mobile 18:10 + anh user: nut 'Mo rong' nam tren cung tui canh so o (237/240), chu 'Mo rong' + title 'Mo rong ruong'. Chan doan cho thay nut CO nhung AN (0x0) va khong thay luoi -> tui da bi dong sau khi quet tui chinh. Sua: khong thay nut hien -> mo lai Hanh trang (uiOpenNav) roi cho nut toi 2.5s; uiFindBtn maxLen 26 (chu + title dai 21).
- Hoc anh: anh Ruong ngua = ep/box2.png (log). Test mock: tui bi dong truoc buoc Mo rong -> mo lai, mo 7/7, 0 Mo tat ca, 0 mua ruong.
## PC: an lau -> trang xoa + 1 khung/giay (07/12 18:20)
- Log build 83: an game (khay) ca 2 acc 1 khung/giay; an lau hien lai trang xoa. GOC: applyHiddenWindow dua cua so ra -32000 -> Windows/Chromium coi cua so bi che, ha toc do ve roi bo be mat GPU.
- Sua: an game / thu nho vao khay GIU cua so tai cho, trong suot 100% + chuot xuyen qua + bo focus (khong dua ra ngoai man hinh). config.hide.offscreen=true de dung lai cach cu. Che do 'dim' khong doi.
- Tu chua trang xoa: whiteCheck chup bang dieu khien + o game dang hien (>50px, da tai >60s); >97% diem anh trang -> lan 1 ve lai (repaintAll), lan sau van trang -> tai lai phan do (game tu dang nhap lai), log 'bi TRANG XOA ... tu tai lai'. Chay 2.5s + 6s sau khi hien lai va moi 45s khi dang hien.
## 1.0.62 (vlmauto-188)
- Log PC build 85: tui KHONG mo (nut 'Mo rong' an 0x0, 'nhan quanh luoi' la chat/ban do) -> quet nham 15 o cua thanh khac. Mo tui: uu tien nut tab data-t="inv" (mobile hien; PC an nhung el.click() van chay), cho nut 'Mo rong' HIEN; khong duoc moi bam icon theo thu tu. Luoi quet = luoi trong to tien cua nut 'Mo rong' (bagRoot), khong lay luoi bat ky tren trang. Mo lai tui (khi bi dong giua chung) dung cung openBag. Khong mo duoc -> log kem uiNavBarDiag (30p/lan).
## 1.0.63 (vlmauto-189)
- User: gui thu kem goi manh / do An Bang chi tich 1 mon moi thu -> ton thoi gian. Logic da la chon toi da 10 mon/thu (it hon = het do thi gui luon). Nghi van: game ve lai luoi sau moi lan chon -> o cu bi tach, bam vao khong an. Sua: cellAt(ix) lay lai luoi moi theo vi tri khi o bi tach; sau khi chon xong kiem tra lai o da chon (khi game co dau tich/class sel): o bi bo chon -> bam chon lai; log '[Thu] Kiem tra o da chon: game dang tich X/N'.
- Test mock luoi ve lai moi lan chon (13 An Bang + 2 do khac): thu 1 = 10 mon, thu 2 = 3 mon (ban cu thu 2 gui 5, lan ca do khong can). CHUA co log that -> doi dong [Thu] cua user.
## 1.0.64 (vlmauto-190)
- Video user 19:31 (gui thu, moi thu chi kem 1 goi manh / 1 do An Bang). Them vao 1.0.63: bam o trong khung 'Kem mon do' DUNG 1 LAN bang el.click() (selClick) thay uiClick (uiClick gui nhieu su kien va bam ca o cha co data-id/onclick -> o co the bat/tat, chon mon sau lam bo chon mon truoc). Mon can gui ma game co dau chon nhung o chua duoc chon -> moi bam them bang uiClick. Bo chon / chon lai cung dung selClick.
- Test mock (13 An Bang + 2 do khac): thu 1 = 10 mon, thu 2 = 3 mon. Can log [Thu] that ('Kiem tra o da chon: game dang tich X/N').
## 1.0.65 (vlmauto-191)
- Video mobile 19:57 (log [Thu] 19:51-19:54): 'Quet 231 o, chon 1 mon' + '1 o xep chong nhieu mon nhung khong thay o nhap so luong' -> do An Bang la 1 O XEP CHONG, moi thu chi kem x1. Sua: o xep chong khong co o nhap so luong -> BAM THEM vao o do; chu 'Dang chon' doi va o van duoc chon thi bam tiep toi du (toi da 10 mon/thu, khong qua so trong chong). Bam them bi bo chon -> chon lai, ghi A.mailStackNo (khong thu nua trong phien). Log '[Thu] O xep chong N mon: bam them -> kem X mon' hoac ly do khong tang duoc.
- Nhan biet thu da di them: chu 'Dang chon' trong sau khi bam Gui.
- Test mock chong 13 mon (bam = +1): thu 1 x10, thu 2 x3; mock 13 An Bang le: 10 + 3.
- Sat Thu: khung chat ve lai doc lai ca dong ha boss CU (3 ten khac nhau cung 1 giay) -> chong trung cung ten 10 phut (truoc 90s).
- Boss HK: sau khi ha boss cho 3 phut (truoc 2) roi ket thuc khung uu tien, quay lai tien trinh cu (y user).
- Video xac nhan mo goi manh da chay: 'Quet 60 o / 3 trang ... mo goi manh 4 lan', 'nhan anh: bo qua 62 o khac anh'.
## 1.0.66 (vlmauto-192)
- User: do KHONG xep chong (chi goi manh moi co xN trong 1 o); bam them = BO CHON. GO phan 'bam them o xep chong' cua 1.0.65. Moi o chi tich 1 lan.
- Van chi kem 1 mon/thu: them chan doan. cellAt giu luoi goc (o cha cua cac o), luoi ve lai thi lay lai tu chinh no; mat o -> ghi ly do. Log 'Quet X/Y o ... | dung som: ...' (X = so o da bam that). '[Thu] Chan doan chu Dang chon: oN: "truoc" -> "sau" => doc "ten" [dang tich]' cho 4 o dau sau khi da chon 1 mon, de biet game hien chu Dang chon the nao khi chon mon thu 2.
- Boss HK: cho 1 phut 15 giay sau khi ha boss (user chot) roi quay lai tien trinh cu.
## 1.0.67 (vlmauto-193)
- Log mobile 22:25-22:27 (vlmauto-188): xong het hoat dong (DaTau 200/200, PhoBan xong) nhung '[Auto] Cho xong viec mua/doi (TheGD) roi moi vao Leo Thap' lap lai -> ket o che do Nhiem Vu. muaTheGiaoDich that bai IM LANG (return som khi khong mo KTC / khong thay nut Mua / nut xac nhan). Sua: dem A.theGdTry (theo ngay giao dich); thu >=2 lan chua mua duoc (hoac game bao thieu KNB khoa) -> shopTasksPending KHONG giu Leo Thap vi TheGD nua (van thu lai ngam moi 35s). Log '[TheGD] Chua mua duoc (lan thu N hom nay): <ly do>' (10p/lan).
- Anh user: man hinh 4 cot hep (T1 'Cap 1', T3/T4 trang) = che do bo cuc '4 Doc' cua app, khong lien quan sua script; doi '1 Tab' / '2x2' trong Dieu khien nhanh. Log van la vlmauto-188 -> may chua len ban moi.
## 1.0.68 (vlmauto-194)
- User: tat 'Tu goi Sat Thu' trong game thi auto tu bat lai (troThu bat theo cfg.st). Them tuy chon cfg.stMinLv 'San Sat Thu tu cap' (0 = moi cap): mobile AutoConfigDialog (canh Mua Lenh Bai Sat Thu) + PC panel. stOn() = cfg.st && cap >= stMinLv; thay cho A.cfg.st o: stXong, troThu, muaLb, stCon/stIdle, dem LB, checklist, after. Duoi cap ma game dang bat Tu goi Sat Thu -> api troThu tat 'st' (2p/lan), log '[ST] Chua du cap N ... tat Tu goi Sat Thu'. Giu tran Sat Thu dang danh (satDropAt) van dung cfg.st. stMinLv trong CFG_MODE_KEYS.
- Muon tat han Sat Thu: bo tich Sat Thu trong cai dat auto (auto se khong bat lai).
## 1.0.69 (vlmauto-195)
- Anh log 22:20-22:21: Da Tau 200/200 nhung con 25 Lenh Bai -> dtLenhCon (ldt>0) coi la CON luot: 'quet 10p: phat hien con luot Da Tau' + 'Chuyen Nhiem Vu' lap lai, khong vao Thap. User yeu cau: quet 1 luot sau khi vao game, xac dinh con/het, LUU lai, khong quet thuong xuyen; chi lap lai khi dang nhap lai.
- So ghi ngay 'dtx' (dayAdd, luu localStorage theo nhan vat/ngay): Da Tau xong khi server bao du / bang NV het / hom nay >= toi da va (Lenh Bai = 0 hoac da dung du LB/ngay (bang NV 'dung X/Y') hoac toi da >= 200). Da ghi -> dtDoneByApi=true, checklist 'DaTau' xong, quet 10p khong keo ve Nhiem Vu. Log '[DT] Da Tau XONG hom nay (...) -> luu lai'.
- nvScanTick: quet 1 lan ngay sau khi tai trang (= dang nhap), log '[NV] Quet hoat dong sau khi vao game: DaTau XONG/con | PhoBan ... | Thuyen ...'. Lan dau nay neu bang bao Da Tau con (done<max, chua het) ma so ghi la xong -> xoa so ghi (tranh ghi nham). Sau do chi quet lai (20p) khi con DT/PB/Thuyen chua ghi xong.
- Test mock NV: 171/171 HET; 12/40 con -> log quet sau vao game dung.
## 1.0.70 (vlmauto-196)
- Anh user 23:01: chuong bao 'Nhat duoc do Hoang Kim — Toa Tu Hoang Kim giap' 8 lan (22:22-23:01) -> troi mat thong bao khac. Nguyen nhan: khung chat ve lai / tai lai trang doc lai dong nhat do cu, chong trung chi 25s. Sua: sysAlert bo qua thong bao CUNG noi dung (bo '[Tab N]') trong 60 phut, luu localStorage vlm_alert_seen (qua tai trang, don muc >6h). pickupNotify: cung ten mon trong 60 phut = 1 lan.
## 1.0.71 (vlmauto-197)
- Anh user 23:08: '[TheGD] khong thay nut Mua The Giao Dich' nhung the nam ngay trong Bang KNB khoa (khong co tab Giao dich), khung co mo ta dai >220 ky tu nen findTheGiaoDichBuyButton bo qua. Sua: tu tung nut 'Mua' leo len cha (<=5) toi khung dau tien co 'the giao dich' va chi 1 nut Mua -> bam nut do. Them: dong trang thai Ky Tran Cac co 'The Giao Dich HH:MM:SS' (the con hieu luc) -> coi nhu xong hom nay, khong mua them.
- Mobile: BO che do thu nho '4 Doc' / '2x2' (mac dinh khi mo app la 4 Doc -> 4 cot hep, game khong vao duoc, loan man hinh). MainViewModel mac dinh + luon SINGLE_TAB; go nut 4 Doc/2x2 trong Dieu khien nhanh va menu VIEW; nut VIEW chi con 1 Tab.
## 1.0.72
- User: 'thu nho' KHONG phai che do 4 Doc / 2x2 -> GO thay doi giao dien cua 1.0.71 (tra MainViewModel, ControlSheet, HeaderBar ve nhu 1.0.70: mac dinh 4 Doc, giu nut 4 Doc/2x2/1 Tab). Script giu nguyen (vlmauto-197).
## 1.0.73 (vlmauto-198)
- User chon: bo 'Auto tu dong bang' (ThuGon=60s: closeStaleModalIfNeeded dong bang game dang mo sau 60s khong thao tac -> loan man hinh). getIdleCollapseMs() luon 0; cfg idleCollapseSec ep 0 (JS DEF + setCfg); Kotlin IDLE_COLLAPSE_DEFAULT_SEC = 0. Log 'Luu & quet ngay' se ghi ThuGon=Tat. Cac buoc auto tu mo bang (thu, tui, KTC...) van tu dong lai bang cua chinh no.
## 1.0.74
- User: o 'San Sat Thu tu cap' khong go duoc so (ban phim may ao). Them hang nut chon nhanh duoi o: Moi cap / 100 / 120 / 140 / 150 / 160 / 170 / 180 / 200 (bam la dien vao o, nut dang chon to vang). Bam Luu de ap dung. Script khong doi (vlmauto-198).
## 1.0.74
- Mobile cai dat Auto: user khong go duoc so o 'San Sat Thu tu cap' (o duoi cung) va de quen. Chuyen len NGAY DUOI o tich 'Sat Thu': khi tich Sat Thu hien hang nut chon cap (Moi cap / 90 / 120 / 150 / 160 / 180 / 200), bam chon khong can go so; go o nhap so cu. Script khong doi (vlmauto-198).
## 1.0.75
- 2 phien cung lam 1.0.74 (nut chon cap Sat Thu): gop lai. CHI giu hang nut ngay duoi o tich 'Sat Thu' (Moi cap / 100 / 120 / 140 / 150 / 160 / 170 / 180 / 200); bo hang nut thu 2 nam duoi 'Mua Lenh Bai Sat Thu' va o nhap so cu.
## 1.0.76 (vlmauto-199)
- User 08/12: nhieu tab khong tu mua het do theo ngay (Lenh Bai Da Tau...), hoac buoc mua bi day ra sau. Tien trinh CO DINH moi lan vao game (A.bootDone, reset khi tai trang):
  (1) quet het hoat dong (nvScanTick, luu so ghi) -> (2) mua do theo ngay: Lenh Bai Da Tau (KTC, daTau), Lenh Bai Bang (muaVatPhamBangHoi), The Giao Dich, Khan -> (3) moi chay hoat dong (cheDo). Buoc 3 bi giu toi khi mua xong hoac toi da 4 phut (khung Boss HK van uu tien). Log '[Khoi dong] ...'.
- daTau: CHI Leo Thap truoc day return ngay -> KHONG mua Lenh Bai Da Tau. Nay van mua (neu tich Mua LBDT), chi bo qua phan con lai.
- PC: chua test.
## 1.0.77 (vlmauto-200)
- PC (build 97, acc DV010 cap 102): '[Bang] Khong tim thay nut Bang Hoi' MOI PHUT + '[ToDoi] Khong mo duoc bang To doi', '[MoTui] Khong mo duoc Hanh trang', '[Phai] Khong thay nut Nhan vat' -> giao dien PC khong tim duoc icon thanh duoi (hoac nhan vat chua vao bang).
- Sua/chan doan: uiFindNavIcon them buoc dung nut tab AN (#tabs / [data-t], .click() van chay) khi khong co nut hien; findBangHoiBtn thu them uiFindNavIcon('bang hoi'). Khong thay nut Bang 3 lan -> 30 phut moi thu lai (het lap log moi phut); log 30p/lan kem uiNavBarDiag mo rong: vn-n21 [data-n:tip], tabs [data-t:chu(an)], u20bar, kich thuoc trang. CHO LOG PC de sua dung.
## 1.0.78 (vlmauto-202)
- Gui thu (anh user 01:05): khung thu hien '✓ Dang chon N/10 mon:' la dong tieu de RIENG, ten mon nam o khung danh sach ben duoi (moi mon 1 dong). mailSelectedName lay phan tu hep nhat 'dang chon...' = chi tieu de -> tu mon thu 2 khong doc ra ten -> coi la khong can, BO CHON -> moi thu 1 mon. Sua: mailSelectedList (tieu de hep nhat + khung ke ben, lay cac dong ten) va mailListAdded (so sanh danh sach truoc/sau khi bam) -> ten o vua bam = mon moi them. Tich lien tuc moi mon can gui toi 10 mon/thu.
- Test mock dung dinh dang game (tieu de rieng + danh sach, xen Goi Manh / An Bang / do khac): thu 1 = 10 mon, thu 2 = 3 mon. Mock cu van 10 + 3.
- Lenh Bai Da Tau Ky Tran Cac: mua that bai 2 lan ma KHONG thieu KNB khoa -> khong bo qua ca ngay nua, thu lai moi 3 phut (mua kip truoc khi het 40 nhiem vu mien phi). Chi bo qua hom nay khi thieu KNB khoa (va khong bat doi KNB->KNB khoa).
## 1.0.79 (vlmauto-203)
- Anh PC user 01:17 (bang Bang: Thong Tin / Cong Hien / Cua Hang / Lo Dot Do / Thu Trieu; Cong Hien: 'Gop luong 1 van=1 diem, Hom nay 0/4000 van', 'Gop KNB Hom nay 0/400'; Cua Hang > Vat pham: 'Lenh Bai Da Tau 50 diem, Hom nay 0/10, Doi / x10'): KHOP voi logic muaVatPhamBangHoi (gop Cong hien truoc -> doi LBDT; doc 'hom nay X/Y'). Loi PC chi o buoc TIM ICON mo bang (icon khong chu).
- Hoc icon tu cu bam THAT cua nguoi choi (installNavLearner): bam icon o nua duoi man hinh -> 0.9s sau xem bang vua hien theo chu dac trung (Bang: cong hien+cua hang; Hanh trang: mo rong+moi nhat; Nhan vat: tiem nang; To doi; Nhiem vu: da tau+pho ban; Lo ren) -> luu chu ky icon (id/data-n/data-t/anh img/anh nen) vao localStorage vlm_nav_learn. uiFindNavIcon + findBangHoiBtn dung icon da hoc TRUOC. Log '[Nav] Da hoc icon "..."'. Test mock: bam icon data-n=zz7 mo bang -> hoc dung.
## 1.0.80 (vlmauto-204)
- Log mobile 01:24-01:29 (1.0.78): CHON DU 10 MON da chay (gui 10 mon: An Bang + Goi Manh x59, x52...). Nhung thu khong di: hop xac nhan cua game 'Gui 10 mon (... ×33) + 470k KNB cho X?' dai > 300 ky tu -> mailFindConfirm bo qua -> KHONG bam 'Gui' -> coi la that bai, thu lai 7 muc KNB (472000, 471940...) roi 'Bam Gui thu nhung khong thay thu di' (52s). Sua: nhan hop xac nhan dai toi 2000 ky tu + mau '^gui N mon ... cho'; bam nut dong y DUNG 1 lan (el.click).
- mailGameMsg bao loi nham ('Game bao: Goi Manh Loi Khung...' vi khop 'loi ' trong ten mon). Bo 'loi ' va 'the giao dich' tran; chi khop cum bao loi that (chua co/can/het han the giao dich, khong the gui, khong du, that bai, bi loi, loi:).
- Test mock hop xac nhan dai: thu 1 10 mon + bam Gui, thu 2 3 mon.
## 1.0.81 (vlmauto-205)
- User: khong muon phai tu bam de app hoc icon PC; de nghi doi chieu icon ban mobile sang PC. Lam tu dong: navFindByMobileIcon - lay ANH icon (img src / anh nen) cua nut tab kieu dien thoai (#tabs [data-t], co chu 'Hanh trang', 'Bang hoi'...; tren PC van nam AN trong trang) roi tim icon dang HIEN tren man hinh PC co CUNG anh -> bam icon do. Dung trong uiFindNavIcon (truoc buoc bam tab an) va findBangHoiBtn. Log '[Nav] Nhan dien icon "..." bang ANH giong ban dien thoai (...)' 30p/lan. Van giu hoc tu cu bam tay (1.0.79) lam du phong.
- Test mock: tab an co anh bag/char/guild (img va anh nen) -> tim dung icon PC p2/p1/p3.
## 1.0.82 + 1.0.83 (vlmauto-206/207)
- PC (anh 08/12 01:46): Hanh trang la cua so noi '17/60 [Mo rong] Moi nhat' (NHIEU O TRONG); bam 'Mo rong' mo CUA SO RIENG 'Mo rong ruong' (tab 1 / 2🔒 / 3🔒, luoi, nut 'Dong lai'). Loi: mailGridCells can >=80% o co anh -> khong nhan ra luoi tui PC / trang ruong trong -> lay nham luoi khac, khong quet duoc ruong mo rong.
- Sua (chi trong goiMoRun, giu nguyen luong mobile): bagGridCells = luoi theo HINH DANG (>=6 o vuong cung kich thuoc 18-130px); gridOf uu tien luoi nay trong khung tui/ruong (mobile tui day o -> cung luoi nhu cu). Bo qua o TRONG (khong anh) khong bam. findExtRoot: neu khong thay luoi thi lay to tien gan nhat co nut trang '1' + 'Dong lai' (cua so PC). Trang ruong trong -> sang trang ke (truoc day dung ca vong).
- Test: mock mobile goi5/goi6/goi7 van 7/7; mock PC (tui 60 o chi 8 co do + cua so Mo rong ruong rieng, trang 2-3 khoa) -> mo 4/4, bo qua trang khoa, 0 Mo tat ca, 0 mua ruong.
- Mobile: GUI THU da test ok -> ghi muc On dinh.
## 1.0.84 (vlmauto-208)
- User: tui 240 o = ruong chinh 60 + 3 trang ruong mo rong x 60; log mobile 02:14 'Quet 120 o / 3 trang' + 'Ruong mo rong: bo qua trang chua mo khoa 1' -> trang 1 bi coi la KHOA, khong quet. Nguyen nhan: extPageBtns nhan chu bat dau bang so (vd '10', '12' gan khung) la nut trang 1 va 'dai hon 1 ky tu' -> khoa, roi bo qua nut '1' that (seen). Sua: chi nhan nut dang dung '1'..'9' (co the kem 🔒); khoa = co 🔒 hoac class/html co lock/khoa. (Muc mo goi manh dang On dinh: user yeu cau bo sung.)
- Test: mock co chu '10','12' canh thanh trang -> van quet trang 1; goi5/6/7 7/7; goipc 4/4.
## 1.0.85 - PC tab "Nhieu acc" (luoi) - y tuong user 07/12 (DOI_CHIEU_MOBILE_PC.md muc 4)
- panel: tab '🧩 Nhieu acc': chon 2 o / 4 o / 6 o / Doc 4 cot (giong dien thoai), nhieu acc hon so o -> nut ◀ ▶ chuyen trang. Moi o: thanh tieu de (ten acc, cap/phai, nut 'Mo riêng' -> mo acc do o tab Game de choi tay) + game that cua acc (BrowserView dat dung vao o). Bam truc tiep vao o de choi tay. Luu lua chon (localStorage panel vlm_grid_mode / vlm_grid_cover).
- He so thu nho: o ngang ~ man PC 1100x700, o doc ~ man dien thoai 420x800 (0.3-1). Roi tab / an game -> setGrid(null): tra ve 100%, acc nen nhu cu.
- 'Che o' (cong tac, mac dinh TAT, nho lua chon): phu lop den trong trang game (pointer-events:none, html:hover thi an) -> re chuot vao o moi hien hinh. KHONG ha FPS, khong doi cach game chay. Muc dich: kin dao o van phong.
- main.js: p:grid (o + zoom), applyLayout uu tien o luoi, meterState 'luoi', applyGridCover dinh ky 20s. Script auto khong doi (vlmauto-208).
- Test: panel voi API gia: 5 acc (4 dang mo) -> 4 o dung vi tri; Doc 4 cot zoom 0.59; Che o bat; 2 o -> 2 trang; roi tab -> tat luoi.
- (bo sung 08/12 06:45, user: nhieu hon 6 acc) Them bo cuc 8 o (4x2), 9 o (3x3), 12 o (4x3), Doc 6 cot. Nhieu acc hon so o -> nut 'Nhom 1 / Nhom 2 / ...' (nhom 1 = N acc dang mo dau tien, nhom 2 = N acc tiep theo; re chuot vao nut hien ten acc dau -> cuoi), nho nhom dang chon (vlm_grid_page). Test: 13 acc dang mo, 6 o -> 3 nhom, Nhom 2 = acc 8-13; 12 o zoom 0.3.
## 1.0.86 (vlmauto-209) + PC
- Mobile cai dat Auto (user: lam giong Sat Thu): tich 'Gui thu ve acc chinh' -> NGAY BEN DUOI hien nut '📨 Gui ngay' (chuyen tu cuoi muc len); tich 'Quet tui, tu mo goi manh' -> hien nut '📦 Mo goi ngay' (moi). Cfg goiMoNowAt (Kotlin + JS DEF + CFG_COOL_MAP xoa cooldown goi_mo); goiMoTick: goiMoNowAt moi -> quet tui ngay, log '[MoTui] Mo goi NGAY theo yeu cau'. (Logic mo goi / gui thu dang On dinh: KHONG doi, chi them nut kich hoat.)
- PC: user hoi Win+L (khoa may) game con chay khong. Da co san: prevent-app-suspension, disable-renderer-backgrounding, disable-backgrounding-occluded-windows, backgroundThrottling=false. Them powerMonitor: lock-screen/unlock-screen/suspend/resume -> ghi Nhat ky; [Do FPS] trang thai 'MAY DANG KHOA (Win+L)' de do game co duoc ve khi khoa; mo khoa / may thuc -> repaintAll + whiteCheck. Che do ngu (sleep) thi game dung - khong tranh duoc.
## PC Nhieu acc - Che o (08/12 07:54)
- Anh user (Doc 4 cot, Che o BAT): canh game den nhung nut/khung chat van hien -> 'khong thay hoat anh'. Nguyen nhan: lop den #__vlmCov z-index max nhung giao dien game cung z-index cao, nam sau trong DOM -> noi len tren lop den; chi canh (canvas) bi che. Sua COVER_CSS: nen html den + 'html:not(:hover) body{opacity:0}' -> che TOAN BO o khi chuot khong o tren; re chuot vao la hien het. Khong doi FPS / cach game chay. Test: UI z-index max van bi che, re chuot vao hien ca canh + UI.
## 1.0.87 (vlmauto-210) - CHI SUA PC (user 08/12 08:38: mobile giu nguyen, chi sua mobile khi user yeu cau)
- Log PC (build 109-110): thanh icon duoi PC = button.vn-n21 data-n: nv=Nhan vat, dc=Hanh trang, kn=Ky nang, lr=Lo ren, nvu=Nhiem vu, hh=Hao huu, doi=To doi, bang=Bang hoi, ht=He thong. Loi chung: uiFindNavIcon bam tab kieu dien thoai AN (#tabs data-t) truoc -> khong mo duoc bang (Hanh trang 'Mo rong' an 0x0, 'Khong mo duoc bang Nhiem vu', 'Khong mo duoc bang To doi', gui thu ngay khong chay).
- Sua (deu chan bang isPcUi() = co >=5 button.vn-n21 dang hien -> mobile khong doi): UI_NAV_DATA_N_PC + pcNavIcon -> uiFindNavIcon tren PC bam icon data-n TRUOC moi cach khac; openBag tren PC khong bam tab an inv.
- Bang 'Khong thay muc Cong hien de gop': PC root = body, quet cat 320 phan tu -> khong toi cua so Bang. Nay PC bam thang [data-t="gop"] (Cong hien) (Cua hang da dung [data-t="shop"]).
- To doi thanh vien PC: loi moi chi hien khi bam icon To doi -> icon 'doi' co dau bao (so / cham) thi bam mo (30s/lan), roi bam 'Dong y' (hop co 'to doi' + 'moi').
- Khan PC: thu 2 lan chua xong -> khong giu Leo Thap (log: 'Cho xong viec mua/doi (Khan)' 20 phut).
- Win+L (log 07:53-08:33): ca 2 acc 1 khung/giay suot luc khoa, DT 'game gan nhu khong duoc ve' -> khi khoa may Windows ngung ve -> nhan vat gan nhu dung. Chua sua (can doi cach ve: offscreen rendering) - cho user quyet.
- Test: mock PC (5 icon vn-n21, data-n=dc) mo 4/4; mock mobile goi5-8, mail3/4, nav, nv, navimg khong doi.
- (08/12 09:02) User CHOT: KHONG lam ve ngam (offscreen) cho Win+L - anh huong nhieu phan da on dinh, khong dang. Khuyen user: khong khoa may khi treo, chi tat man hinh (Sleep=Never) hoac An game / khay. Cho user test build 111 (1.0.87) truoc khi lam tiep.
## 1.0.88 (vlmauto-211) - MOBILE (user yeu cau)
- Sat Thu: them 'Ket thuc Sat Thu o cap' (cfg stMaxLv, 0 = khong gioi han) ngay duoi hang chon cap bat dau: Khong gioi han / 150 / 160 / 170 / 180 / 190 / 200 (chi hien cap > cap bat dau). stOn(): cap >= stMaxLv (va stMaxLv > stMinLv) -> coi nhu tat Sat Thu: khong lam/mua Lenh Bai Sat Thu, tat 'Tu goi Sat Thu' cua game (troThu), xong hoat dong -> Thap. Log '[ST] Da dat cap ket thuc N ... bo Sat Thu -> lam viec khac / Thap'. Ly do: cap 200 la toi da, khong nhan exp.
## 1.0.89 (vlmauto-213)
- MOBILE giat/lag (user 09:29, ban 1.0.88): cac them moi cho PC chay ca tren mobile: (1) installNavLearner bat MOI cu cham nua duoi man hinh -> doc innerText ca trang 2 lan (ep tinh lai bo cuc); (2) goiMoRun dung bagGridCells (do kich thuoc tung o, getComputedStyle tung o) -> buoc moGoi 165s. Sua: installNavLearner CHI PC; goiMoRun tren mobile dung lai mailGridCells + khong loc o trong (y nhu 1.0.82 da on); isPcUi nho ket qua 15s.
- PC (log build 111): icon thanh duoi la nut BAT/TAT cua so -> uiClick gui nhieu su kien = mo roi dong ngay ('Bam Hanh trang nhung khong thay Mo rong', 'Khong thay muc Cong hien', 'Khong thay o nhap ten can moi'). Sua: tren PC bam icon vn-n21 DUNG 1 lan (el.click) trong uiOpenNav; icon Bang chi .click() (bo dispatchRealUiClick). Test mock icon bat/tat: mo 4/4.
- PC an game / khay: 'an game: ve 1 khung/giay' -> cua so opacity 0 bi Windows coi la khong hien. Nay opacity 0.01 (gan nhu vo hinh).
- Gui thu: game bao 'Can The Giao Dich de gui thu kem KNB / do' -> dung ngay, log huong dan bat 'Tu mua The Giao Dich' (truoc day thu lai nhieu muc KNB vo ich).
## PC cap nhat (08/12 09:44)
- Anh user: thanh ben bao 'Co ban PC moi build 112' trong khi da co 113 (ket qua kiem tra cu). Them nut '⟳ Tim ban moi nhat' ngay duoi 'Cap nhat ngay'; downloadAndApply kiem tra lai release pc-latest ngay truoc khi tai -> luon tai build moi nhat, khong phai cap nhat 2 lan.
## 1.0.90 (vlmauto-214) - MOBILE: TRA MO GOI MANH VE BAN DA CHOT (1.0.84)
- User 10:14: mo goi manh dang loi quet tui. Nguyen nhan: 1.0.89 (giam lag) doi goiMoRun tren mobile ve mailGridCells + bo loc o trong -> KHAC ban 1.0.84 user da test ok. Nay chep NGUYEN goiMoRun cua 1.0.84 (commit ef83aca), chi giu 1 cho chan PC trong openBag (isPcUi -> khong bam tab an; mobile y nhu 1.0.84).
- QUY TAC: KHONG DUOC sua goiMoRun cho mobile nua. Moi thay doi cho PC phai nam ngoai ham nay hoac chan bang isPcUi() ma KHONG doi duong chay mobile.
## 1.0.91 (vlmauto-215) - RA SOAT MOBILE so voi cac ban da chot (user 10:28)
- So sanh tung ham voi 1.0.80 (gui thu + lo ren ok) va 1.0.84 (mo goi ok). Thay doi con chay tren MOBILE ngoai y user:
  (1) findBangHoiBtn goi navFindByMobileIcon (1.0.81) -> co the bam nham icon tren mobile. Nay navFindByMobileIcon CHI PC.
  (2) mailRunOnce dung som khi game bao thieu The Giao Dich (1.0.89) -> nay CHI PC.
- Cac thay doi con lai deu chi chay tren PC (isPcUi) hoac la tinh nang user yeu cau (cap bat dau/ket thuc Sat Thu, nut Gui ngay / Mo goi ngay, tien trinh khoi dong 1.0.76). goiMoRun = ban 1.0.84 (1.0.90). mailRunOnce / mailSelectedList / mailFindConfirm / mailPackFragments = nhu 1.0.80.

## PC luoi Nhieu acc (08/12 10:50) - CHI PC, khong dong mobile
- Loi: o luoi (nhat la Che o + re chuot) chi hien nut, canh game toi/mat hoat anh, khac khi mo tab rieng.
- Nguyen nhan: o thu nho bang zoom trang (setZoomFactor < 1) -> devicePixelRatio cua game < 1 -> canvas canh game ve sai.
- Sua (pc/main.js, pc/panel/panel.js): dung gia lap man hinh enableDeviceEmulation (scale) - game van chay o kich thuoc nhu tab rieng (zoom 1, dpr goc), chi thu nho hinh vao o. Da thu Electron 33: trang thay 800x600 dpr1, hinh thu 0.5 dung, click map dung toa do.
- Nut moi tren thanh luoi: "Thu nho: Giong tab rieng / Zoom cu" de quay lai cach cu neu can. Log "[Luoi] o WxH -> game ve ...".

## 1.0.92 (vlmauto-216) + PC luoi Doc 4/6 cot kieu mobi (user 08/12 10:58)
- User: o Doc 4/6 cot cho chay dang mobi, dung code mobi da on. Cach lam: o Doc gia lap trang rong ~420px (nhu dien thoai), game tu hien giao dien mobi -> isPcUi()=false -> script TU DUNG duong chay mobile da khoa (mo goi 1.0.84, lo ren + gui thu 1.0.80, Bang 07/12). Khong chep/sua code mobile.
- Script: chi them __vlmAuto.uiReset() (xoa nho isPcUi 15s) - PC goi khi o doi giao dien PC<->mobi; mobile khong goi.
- PC main.js: gridMob (panel gui mob=true khi che do doc*), o Doc luon gia lap (ke ca he so 1); roi luoi -> tra ve PC + uiReset. Log '[Luoi] o WxH (doc, kieu mobi) -> game ve 420x980 dpr 1 | giao dien MOBI/PC (...)'.
- Luu y: bam 'Mo rieng' (tab Game rong) acc quay ve giao dien PC -> auto dung duong PC.

## PC sau log build 118 (08/12 11:11) - CHI PC
- Luoi Doc da ra giao dien MOBI (log '[Luoi] ... giao dien MOBI') -> auto chay duong mobile. NHUNG 'game ve 727x1543 dpr 0.58': zoom 0.58 cua ban 116-117 bi Chromium LUU theo tung acc (partition persist) -> app tuong zoom=1 nen khong tra ve. Sua: setZoomTrue doc zoom THAT (getZoomFactor) va dat lai moi lan bo cuc + 1.2s sau moi lan tai trang. (Co the ca tab Game rieng cung dang bi zoom cu -> canh toi.)
- An game / khay: van 've 1 khung/giay' du opacity 0.01. Them disable-features=CalculateNativeWinOcclusion (cach chuan Electron; gop chung voi IsolateOrigins,site-per-process vi appendSwitch sau ghi de truoc). Tat bang config.hide.noOcclusion=false. Trang xoa (ly do go o build 68) da xac dinh do 'thu nho gia' + co whiteCheck tu chua.
- Con lai trong log: Acc chinh thieu The Giao Dich (user bat 'Tu mua The Giao Dich'); Acc 2 'Khong thay muc Cong hien' luc vua vao game (cho log tiep); mo goi: 2 acc khong co goi manh (Acc chinh chua mo khoa ruong mo rong).

## 1.0.93 (vlmauto-217) - CHI PC: tien trinh khoi dong (log build 119, user 11:37)
- Log: '[Khoi dong] Vao game: quet hoat dong...' roi NGAY 'Da mua xong do theo ngay -> bat dau chay hoat dong' nhung KHONG co '[NV] Quet hoat dong sau khi vao game' (Acc chinh khong quet trong 1.5 phut; Acc 2 quet sau 1 phut) -> buoc quet bi bo qua (nvScanTick return som: bang game dang mo / nguoi dung thao tac / khoa bang...) ma tien trinh van chay tiep.
- Sua: preload-game.js dat window.__vlmPcApp=true. Tren app PC: chua quet xong bang Nhiem vu -> KHONG mua do / chay hoat dong, log '[Khoi dong] Chua quet duoc bang Nhiem vu (ly do) -> cho...' (30s/lan), thu lai ngay nhip sau (toi da 3 phut). Mobile khong co co nay -> y nguyen.
- Chua thay trong log dong nao danh dau Pho Ban xong cho Acc chinh (Quet ngay van ghi PhoBan con) -> cho anh/log cho user thay 'da xong'.

## 1.0.94 (vlmauto-218) - DOT 1 bo sung tu 3 ban auto khac (user 09/12 10:55) - CHI PC
- Doc du lieu game truc tiep (window.H5, giong ban Vo Lam Luoi, CHI DOC): h5Snap() = DaTau hom nay/gioi han + LB, PhoBan con/toi da (7 phong x 2 luot theo cap), Thuyen con, KNB/KNB khoa, so mon trong tui. Log '[H5] Du lieu game: ... || bang Nhiem vu: ...' khi tong ket khoi dong va moi 15 phut neu doi -> doi chieu vai ngay roi moi dung thay cho bang Nhiem vu.
- Khoi dong PC: chua mo duoc bang Nhiem vu nhung doc duoc H5 -> sau 45 giay tiep tuc mua do (khong cho 3 phut), log '[Khoi dong] ... da doc du lieu game'.
- Thanh Boss: them 'CPU x% · RAM y% · GPU z%' (re chuot: RAM app, thoi gian chay). Tieu de + thanh ben: 'Sang lap: Thanh Tung'.
- Tu tai lai khi RAM vuot muc: them muc 850 MB (khuyen dung); chi khi acc chay >= 2 gio, ngoai khung Boss HK, moi 3 phut toi da 1 acc.
- Mobile: khong doi (cac ham moi chi goi khi co window.__vlmPcApp).

## 1.0.95 (vlmauto-219) - DOT 2 (CHI PC)
- Trung tam thong bao (kieu VL-IDLE Manager): loc theo loai (Do quy / Can xu ly / Cap nhat / Khac, co so dem), gop tin trung (cung acc + tieu de + noi dung trong 60 phut -> 'xN'), chua doc to vang, bam de danh dau da doc, 'Da doc tat ca', 'Xoa tat ca', phan trang 25/trang. Chon loai nao duoc dem so do + nhay taskbar + gui Discord (mac dinh: Do quy, Can xu ly, Cap nhat; config.notiKinds).
- Tong quan them cot: KN/gio (+% cap, tu cong trang thai game xph/xpp), Pho ban 'Con x/y' (du lieu H5), KNB · khoa · Luong (van), Do quy hom nay (dem thong bao).
- Script: telemetry them xph/xpp/luong (cong trang thai) + pbCon/pbMax/tui (H5, chi PC). Mobile bo qua cac truong nay.

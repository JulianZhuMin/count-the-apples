# 數蘋果 Count the Apples

星星學樂園 / AstraGarten 的幼兒小遊戲，v1.1（2026-12-19）。把蘋果的數量和阿拉伯數字 1 至 5 連在一起。

Play it: https://julianzhumin.github.io/count-the-apples/
Hub: https://julianzhumin.github.io/AstraGarten/

## 玩法

- 封面：數蘋果 Count the Apples，撳「開始 Play」。
- 每次玩五題。1、2、3、4、5 每個數量各出現一次，次序隨機；再玩過會重新隨機排列。
- 左邊是寫實風格的蘋果，右邊是 1 至 5 五個數字按鈕（由上至下順序）。只需要撳，不用拖。
- 排列：1 個蘋果單獨；2 個並排；3 個三角形；4 個正方形；5 個 X 形（中間一個，四角各一個）。
- 數字按鈕：圓角矩形，橙色邊框，有陰影，慢慢放大縮小。
- v1.1：每題蘋果出現時（包括「再玩過」之後），播放馬林巴琴音，每個蘋果一個音，依次是：1 個 do；2 個 do re；3 個 do re mi；4 個 do re mi fa；5 個 do re mi fa sol。
- 撳任何一個數字（啱或錯），都用 HiuMaan 廣東話讀出撳咗的那個數字一次。
- 撳啱：蘋果保持原本排列，每個蘋果在原地跳起轉一圈，並噴出小煙花，另有彩紙和星星向上飄的慶祝動畫；同時播放掌聲、歡呼和哨子聲；大聲讀出該數字；上方多一粒星。
- 撳錯：只讀出撳咗的數字，沒有慶祝動畫、掌聲、歡呼或哨子聲，也不會去下一題，可以再揀。
- 五題答完：上方五粒星一齊閃，然後大慶祝畫面，依次講「好叻」「做得好好」「拜拜」，下面兩個掣：「再玩過 Play again」和「返回星星學樂園 Go back to AstraGarten」。

## 聲音

全部語音用 Microsoft Edge zh-HK-HiuMaanNeural 製作。「五」單獨讀時聲調偏平，聽起來像「嗯」，所以改用同一把 HiuMaan 聲讀「一、二、三、四、五」時最後的「五」剪出來，聲調向上，廣東話語音辨識確認為「五」。

## Offline

Service worker cache: count-the-apples-v1.1.

音效：馬林巴音階、掌聲、歡呼、哨子聲都是用程式合成的原創聲音（`/workspace/count-the-apples-audio-work/v11/make_sfx.py`），沒有使用外部樣本。

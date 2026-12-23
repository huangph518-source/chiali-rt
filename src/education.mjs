// Each row pairs the society's Mandarin and Taiwanese video pages.
const films = [
  ['認識肺阻塞', 6192, 6193],
  ['治療與持續用藥的重要性', 6194, 6195],
  ['急性惡化的徵兆與處理', 6196, 6197],
  ['肺阻塞的共病症', 6198, 6199],
  ['營養照護', 6200, 6201],
  ['戒菸與疫苗注射', 6202, 6203],
  ['呼吸道痰液清除方法', 6204, 6205],
  ['居家氧氣治療', 6206, 6207],
  ['肺部復健運動', 6208, 6209]
]

function filmLink(topic, language, mediaId) {
  return `<a class="text-link" href="https://www.tspccm.org.tw/media/${mediaId}" target="_blank" rel="noopener noreferrer" aria-label="${topic}（${language}，另開視窗）">${language}</a>`
}

const carePlan = '<a class="text-link" href="https://www.nhi.gov.tw/ch/dl-88186-1935b011c31c47b6add9729fdc52f87b-1.pdf#page=9" target="_blank" rel="noopener noreferrer">健保署｜呼吸器依賴患者整合性照護流程圖（PDF，第 9 頁）</a>'

export default [
  {
    id: 'education',
    title: '衛教主題',
    body: `
      <p>最近走一小段路就喘，想知道該做哪些檢查？家人還需要呼吸器，想了解轉病房後的照護？請從您關心的問題開始閱讀。</p>
      <h2>慢性阻塞性肺病（COPD）</h2>
      <ul>
        <li><a class="text-link" href="copd.html">認識肺阻塞</a>　了解長期咳嗽、有痰、容易喘與肺功能檢查的關係。</li>
        <li><a class="text-link" href="videos.html">肺阻塞衛教影片</a>　用國語或台語了解症狀變化、日常照護與肺部復健。</li>
      </ul>
      <h2>家人正在使用呼吸器</h2>
      <ul>
        <li><a class="text-link" href="ids.html">呼吸器依賴整合照護</a>　了解加護病房、呼吸照護病房和居家照護各自的任務。</li>
        <li><a class="text-link" href="ward.html">慢性呼吸照護病房</a>　查詢轉入病房前要準備的文件及聯絡方式。</li>
        <li><a class="text-link" href="decision.html">氣切醫病共享決策</a>　整理病人在意的事，和醫療團隊一起比較氣切與繼續插管。</li>
      </ul>
      <p>衛教資料可幫助您準備就醫時想問的問題。個人病情、檢查結果與照護選擇，請和您的醫療團隊討論。</p>
    `
  },
  {
    id: 'copd',
    title: '認識肺阻塞',
    body: `
      <p>以前上兩層樓不用停，現在走幾階就想休息。像這樣的變化如果伴隨長期咳嗽或有痰，值得向醫師說明。</p>
      <h2>肺阻塞是什麼？</h2>
      <p>慢性阻塞性肺病（COPD）簡稱肺阻塞。呼吸道長期發炎或肺部組織受損，會讓空氣較難呼出。吸菸是常見的危險因子，長期接觸二手菸、粉塵或油煙也可能增加風險。</p>
      <h2>如何確認是不是肺阻塞？</h2>
      <p>許多疾病都可能讓人咳嗽或喘。這些症狀持續出現時，請及早就醫。醫師會詢問病史與生活環境，並視需要安排肺功能檢查，了解您能呼出多少空氣、呼氣速度有多快。</p>
      <h2>看診前可以記下三件事</h2>
      <ul>
        <li>咳嗽或有痰從何時開始？一天中哪個時段最明顯？</li>
        <li>走路、爬樓梯或做家事時，哪件事比以前更容易讓您喘？</li>
        <li>過去或現在有吸菸嗎？在家或工作時，是否經常接觸煙霧或粉塵？</li>
      </ul>
      <p><a class="text-link" href="videos.html">觀看國語與台語肺阻塞衛教影片</a></p>
      <h2>延伸閱讀</h2>
      <ul>
        <li><a class="text-link" href="https://sub.chimei.org.tw/57810/index.php/services/services02/services02-1" target="_blank" rel="noopener noreferrer">奇美醫院呼吸治療科｜肺阻塞病人連續性照護</a></li>
        <li><a class="text-link" href="https://health99.hpa.gov.tw/media/public/pdf/21978.pdf" target="_blank" rel="noopener noreferrer">國民健康署｜台灣肺阻塞全方位照護手冊（PDF）</a></li>
      </ul>
    `
  },
  {
    id: 'videos',
    title: '肺阻塞衛教影片',
    body: `
      <p>選擇主題與慣用的語言，另開視窗到台灣胸腔暨重症加護醫學會觀看影片。</p>
      <table aria-label="肺阻塞衛教影片語言選擇">
        <thead><tr><th scope="col">影片主題</th><th scope="col">國語版</th><th scope="col">台語版</th></tr></thead>
        <tbody>
          ${films.map(([topic, mandarin, taiwanese]) => `
          <tr>
            <th scope="row">${topic}</th>
            <td>${filmLink(topic, '國語', mandarin)}</td>
            <td>${filmLink(topic, '台語', taiwanese)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
      <p>影片介紹常見的照護方式。關於您正在使用的藥品或氧氣設備，請與照護團隊確認個人的使用方式。</p>
      <p><a class="text-link" href="https://www.tspccm.org.tw/km/2540" target="_blank" rel="noopener noreferrer">台灣胸腔暨重症加護醫學會｜完整衛教影片目錄</a></p>
    `
  },
  {
    id: 'ids',
    title: '呼吸器依賴整合照護',
    body: `
      <p>家人病情逐漸穩定，為什麼還需要呼吸器？醫療團隊會持續評估病人的呼吸能力，以及還需要多少呼吸支持，再和病人及家屬討論接下來適合在哪裡接受照護。</p>
      <h2>四種照護環境有什麼不同？</h2>
      <p>呼吸器依賴患者整合性照護（IDS）銜接住院和居家照護。每個人的情況不同，可能只需要其中幾個階段。</p>
      <ul>
        <li><strong>加護病房（ICU）</strong>　治療急重症，密切監測呼吸與其他重要器官的功能。</li>
        <li><strong>亞急性呼吸照護病房（RCC）</strong>　病情較穩定後，團隊評估病人能否逐步減少呼吸器的協助，並進行呼吸訓練。</li>
        <li><strong>慢性呼吸照護病房（RCW）</strong>　為持續需要呼吸器的病人提供較長期的照護，追蹤病情與呼吸能力的變化。</li>
        <li><strong>居家照護</strong>　團隊會和家屬一起評估病人的狀況、家中環境、設備與照顧人力，再討論返家安排。</li>
      </ul>
      <h2>轉銜前可以問什麼？</h2>
      <p>家屬可以先確認目前需要呼吸器的原因、下一階段的照護目標，以及什麼情況下會重新評估。若考慮返家，也可以詢問照顧者要學習的技能、設備維護與遇到問題時的聯絡方式。</p>
      <p><a class="text-link" href="ward.html">了解慢性呼吸照護病房與轉入準備</a></p>
      <p>準備返家時，可先查閱佳里奇美居家護理所的<a href="https://sub.chimei.org.tw/3d300n/index.php/service/sv02" target="_blank" rel="noopener noreferrer">服務項目</a>與<a href="https://sub.chimei.org.tw/3d300n/index.php/service/sv04" target="_blank" rel="noopener noreferrer">申請方式</a>，再和團隊確認適用的服務。</p>
      <h2>照護流程</h2>
      <p>${carePlan}</p>
    `
  },
  {
    id: 'ward',
    title: '慢性呼吸照護病房',
    body: `
      <p>病情已度過急性期，仍需長期使用呼吸器時，醫療團隊會評估是否適合轉入慢性呼吸照護病房（RCW）。醫師、護理師、呼吸治療師與個案管理師共同照護病人，並和家屬討論接下來的安排。</p>
      <h2>如何詢問轉入病房？</h2>
      <ol>
        <li><strong>向護理站詢問床位。</strong>請撥 <a class="text-link" href="tel:+88667263333">06-726-3333</a>，請總機轉接慢性呼吸照護病房護理站，留下聯絡方式。若想了解照護服務，也可轉呼吸治療組分機 <strong>37380</strong>。</li>
        <li><strong>等候團隊評估。</strong>個案管理師會了解病人目前的照護情形，並由醫師評估。等院方確認床位及日期後，再和原照護團隊安排轉送。</li>
        <li><strong>確認要帶的資料。</strong>請先向承辦人員核對病人的健保卡、身分證、病歷摘要及轉診單等文件是否備齊，並詢問陪同辦理者需要攜帶哪些證件。</li>
      </ol>
      <h2>探病和費用如何確認？</h2>
      <p>請在到院前向病房確認當天的探視時段、人數與感染管制規定。若想了解住院費用，可請承辦人員分別說明健保給付、部分負擔、生活照護和耗材等項目。</p>
      <p><a href="https://www.chimei.org.tw/main/cmh_department/54120/guide/32300/guide09.html" target="_blank" rel="noopener noreferrer">佳里奇美醫院住院須知</a>　<a href="https://www.chimei.org.tw/main/cmh_department/54120/guide/32300/guide09.html#data08" target="_blank" rel="noopener noreferrer">陪探病規定</a></p>
      <p><a class="text-link" href="ids.html">比較不同階段的呼吸照護</a></p>
      <h2>延伸閱讀</h2>
      <p>${carePlan}</p>
    `
  },
  {
    id: 'decision',
    title: '氣切醫病共享決策',
    body: `
      <p>如果病人病情逐漸穩定，醫師評估短期內仍無法脫離呼吸器，病人和家屬可能會面臨一個選擇。要繼續使用氣管內管，還是接受氣管造口術（氣切）？</p>
      <h2>兩種方式有什麼不同？</h2>
      <ul>
        <li><strong>繼續使用氣管內管</strong>　管子從口腔或鼻腔進入氣管，可以沿用原有管路。長時間放置可能造成不適、口鼻黏膜或喉部損傷。</li>
        <li><strong>接受氣切</strong>　醫師從頸部建立通往氣管的開口，置入氣切管。部分病人的口腔清潔與呼吸道照護會較方便，同時要考量手術出血、感染風險和後續造口照護。</li>
      </ul>
      <p>兩種管路都能接上呼吸器。何時能減少呼吸器的協助、能否移除管路，仍要看個別病情與恢復狀況。</p>
      <h2>和醫療團隊一起做決定</h2>
      <p>醫病共享決策（SDM）是把醫療團隊的專業評估和病人的生活期待放在一起討論。若病人暫時無法表達，家屬可以分享病人以前說過的想法。</p>
      <ol>
        <li>以目前的病情，兩種方式各有什麼可能的好處和風險？</li>
        <li>病人最在意舒適、溝通，還是日後的照護方式？各個選擇會有什麼影響？</li>
        <li>哪些問題還沒弄清楚？下一次可以在什麼時候和團隊討論？</li>
      </ol>
      <h2>決策參考資料</h2>
      <ul>
        <li><a class="text-link" href="https://sub.chimei.org.tw/57560/index.php/info/info01/27-info01-3" target="_blank" rel="noopener noreferrer">奇美醫院胸腔外科｜認識氣切</a></li>
        <li><a class="text-link" href="https://sdm.tpech.gov.tw/xcsdm/cont?sid=0J215598903590433897&amp;xsmsid=0I344395713692901115" target="_blank" rel="noopener noreferrer">臺北市立聯合醫院｜氣管造口術決策輔助工具</a></li>
      </ul>
    `
  },
  {
    id: 'students',
    title: '實習生須知',
    body: `
      <p>參加長期呼吸照護學臨床實習的同學，請先確認報到地點、班別與臨床指導教師的聯絡方式。每日實習請提早 10 分鐘到單位準備。</p>
      <h2>到單位前</h2>
      <ul>
        <li>依學校和單位規定穿著實習服、白袍與包鞋，佩戴學生證或實習證，攜帶聽診器和筆記本。</li>
        <li>隨身物品從簡，手機請關機或調成震動。進入單位後，先向臨床教師報到。</li>
        <li>若身體不適、可能遲到、需早退或請假，請先聯繫臨床指導教師，依規定辦理請假與補實習。</li>
      </ul>
      <h2>在病人身邊</h2>
      <ul>
        <li>說明自己的實習生身分，尊重病人的意願與隱私。依單位規定做好手部衛生、防護與廢棄物分類。</li>
        <li>收集學習所需資料前先告知教師。筆記及作業請移除姓名、病歷號與其他可識別病人的資訊。</li>
        <li>侵入性處置須遵循標準流程，由臨床教師在場指導。遇到不熟悉的狀況，先請老師協助。</li>
        <li>病人或家屬詢問病情時，請臨床教師或照護團隊協助說明，不自行解釋病情或承諾結果。</li>
      </ul>
      <h2>離開單位前</h2>
      <p>完成當日負責的工作與紀錄，向指導教師交班，確認還有哪些事項要追蹤。課程、作業和評核日期請以當期實習通知為準。</p>
      <p><a href="courses.html">實習課程</a>　<a href="assessment.html">評核方式</a>　<a href="resources.html">下載實習學習單</a></p>
      <h2>延伸閱讀</h2>
      <p><a class="text-link" href="https://www.chimei.org.tw/main/cmh_department/59019/manual/%E7%97%85%E4%BA%BA%E6%AC%8A%E5%88%A9%E6%9B%B8.pdf" target="_blank" rel="noopener noreferrer">奇美醫院｜病人權利書（PDF）</a></p>
    `
  },
  {
    id: 'training',
    title: '實習學習重點',
    body: `
      <p>長期呼吸照護實習可以從一個問題開始。今天照護的病人，和昨天相比有哪些變化？帶著這個問題跟著臨床教師觀察，練習說出判斷的依據。</p>
      <h2>從觀察到交班</h2>
      <ol>
        <li><strong>先了解照護目標。</strong>和教師確認病人目前在哪個照護階段、需要什麼呼吸支持，以及今天要觀察的重點。</li>
        <li><strong>在床邊觀察與提問。</strong>留意病人的呼吸情形和舒適程度。觀察教師如何評估病人的反應，再詢問評估結果會如何影響下一步照護。</li>
        <li><strong>練習用日常語言溝通。</strong>聆聽家屬關心的問題，觀察教師如何解釋專業名詞、確認對方的理解。課後可和老師演練自己的說法。</li>
        <li><strong>交班時說明變化。</strong>依序整理觀察到的情形、已向教師回報的事項與後續追蹤重點。請老師指出還需補充的資訊。</li>
      </ol>
      <h2>每天留一個問題給明天</h2>
      <p>在不記錄個人資料的前提下，寫下今天學會的一件事、還不確定的地方，以及下次想請老師示範的內容。正式學習目標、作業格式與評核標準，依學校及臨床教師當期說明辦理。</p>
      <h2>課前閱讀</h2>
      <ul>
        <li><a class="text-link" href="students.html">實習生須知與報到準備</a></li>
        <li><a class="text-link" href="ids.html">呼吸器依賴整合照護的四個階段</a></li>
        <li><a class="text-link" href="decision.html">認識氣切醫病共享決策</a></li>
        <li><a href="resources.html">下載臨床實習學習單</a></li>
      </ul>
    `
  },
  {
    id: 'courses',
    title: '實習課程',
    body: `
      <p>在慢性呼吸照護病房（RCW），實習生會跟著臨床教師查房、觀察示範、參與個案討論，練習把床邊觀察整理成照護計畫。</p>
      <h2>帶著三個問題進病房</h2>
      <ol>
        <li><strong>病人為什麼來到這裡？</strong>先認識病房工作流程與團隊分工，再從<a href="ids.html">呼吸器依賴整合照護</a>了解病人轉入病房的原因。</li>
        <li><strong>團隊怎麼評估每天的變化？</strong>在教師帶領下閱讀胸部影像和照護紀錄，觀察氧氣治療、人工呼吸道照護與不同呼吸支持方式的使用情形。</li>
        <li><strong>病人和家屬接下來要準備什麼？</strong>參與肺部復原與呼吸器脫離評估的討論，了解團隊如何安排出院準備和居家照護。</li>
      </ol>
      <h2>討論前的準備</h2>
      <p>選一個觀察到的變化，寫下你想向教師確認的問題。請略去可識別個人的資訊。可先閱讀<a href="training.html">實習學習重點</a>，再下載<a href="resources.html">空白學習單</a>。</p>
      <p>課程主題參考民國 114 年 9 月教學訓練計畫。實際課表、操作範圍及作業依當期安排與臨床教師指導。</p>
    `
  },
  {
    id: 'assessment',
    title: '實習評核方式',
    body: `
      <p><strong>以下為民國 114 年 9 月（2025 年 9 月）實習梯次的範例。</strong>請先向臨床指導教師確認本梯次的評分比例、通過標準及繳交日期。</p>
      <h2>當時如何評分？</h2>
      <table aria-label="民國 114 年 9 月實習評分範例">
        <thead><tr><th scope="col">評核項目</th><th scope="col">占比</th><th scope="col">評核內容</th></tr></thead>
        <tbody>
          <tr><th scope="row">實習表現與臨床技術</th><td>70%</td><td>依學習目標、實習紀錄與慢性呼吸照護臨床實習評值表評估。</td></tr>
          <tr><th scope="row">實習心得回饋</th><td>30%</td><td>回顧遇到的挑戰、團隊合作經驗與未來職涯方向。</td></tr>
        </tbody>
      </table>
      <p>該梯次的通過標準為總分達 60 分。資料來自本組民國 114 年 9 月實習教學訓練計畫。</p>
      <h2>如何準備心得？</h2>
      <p>可以從一次向團隊提問的經驗開始。當時你想釐清什麼？教師或其他同仁的回饋如何影響你的判斷？下次遇到類似情況，你會怎麼做？</p>
      <p><a href="resources.html">下載臨床實習學習單</a></p>
    `
  },
  {
    id: 'resources',
    title: '實習學習單下載',
    body: `
      <p>這份單頁學習單供個人練習，適合查房前列出問題、課後整理觀察與教師回饋。請勿填寫病人姓名、病歷號、床號或其他可識別個人的資訊。</p>
      <h2>臨床實習學習單</h2>
      <p><a href="assets/internship.pdf" download="臨床實習學習單.pdf">下載空白學習單（PDF，A4 一頁）</a>　<a href="assets/internship.pdf" target="_blank" rel="noopener noreferrer">開啟列印</a></p>
      <h2>使用方式</h2>
      <ol>
        <li>查房前選一項學習主題，寫下想請教老師的問題。</li>
        <li>討論後記錄自己的觀察，以及老師提醒你再確認的地方。</li>
        <li>離開單位前，寫下明天可以執行的一件事。</li>
      </ol>
      <p>正式作業與評值表請向學校或當期臨床指導教師領取。本站不收件，也不儲存實習紀錄。</p>
    `
  }
]

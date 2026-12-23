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
    title: '呼吸照護指南',
    body: `
      <p>走路比以前容易喘，該看醫師嗎？家人還在用呼吸器，轉出加護病房後要去哪裡？您可以從下列問題找到相關的照護資訊。</p>
      <p><strong>若突然喘不過氣、嘴唇發紫或意識不清，請立即撥打 119。</strong></p>
      <h2>咳嗽、有痰或容易喘</h2>
      <ul>
        <li><a class="text-link" href="copd.html">認識肺阻塞</a>　哪些症狀需要就醫？肺功能檢查能幫助醫師了解什麼？</li>
        <li><a class="text-link" href="videos.html">肺阻塞衛教影片</a>　選看國語或台語影片，了解用藥、日常照護與肺部復健。</li>
      </ul>
      <h2>家人仍需使用呼吸器</h2>
      <ul>
        <li><a class="text-link" href="ids.html">呼吸器依賴整合照護</a>　比較不同病房的照護重點，了解返家前要做哪些準備。</li>
        <li><a class="text-link" href="ward.html">慢性呼吸照護病房</a>　查詢轉入流程、聯絡電話、應備文件與探病規定。</li>
        <li><a class="text-link" href="decision.html">繼續插管或氣切？</a>　了解兩種方式的差異，和醫療團隊討論病人的意願。</li>
      </ul>
      <p>看診時，請把您最在意的問題告訴醫療團隊。醫師會依您的病情和檢查結果，和您討論合適的照護方式。</p>
    `
  },
  {
    id: 'copd',
    title: '認識肺阻塞',
    body: `
      <p>以前能一口氣爬兩層樓，最近卻得在半途停下來休息嗎？如果您活動時比以往容易喘，或經常咳嗽、有痰，請及早就醫，讓醫師找出原因。</p>
      <p><strong>若突然喘不過氣、嘴唇發紫或意識不清，請立即撥打 119。</strong></p>
      <h2>什麼是肺阻塞？</h2>
      <p>慢性阻塞性肺病（COPD）簡稱肺阻塞。呼吸道長期發炎或肺部組織受損，會讓空氣較難從肺部呼出。吸菸是常見的危險因子，長期接觸二手菸、粉塵或油煙也可能增加風險。</p>
      <h2>醫師如何判斷是不是肺阻塞？</h2>
      <p>許多疾病都會引起咳嗽或喘。醫師會詢問您的症狀、病史與生活環境，並視需要安排肺功能檢查。檢查時會測量您能呼出多少空氣，以及呼氣的速度，幫助醫師判斷氣流是否受阻。</p>
      <h2>看診前，先記下三件事</h2>
      <ol>
        <li><strong>症狀出現的時間</strong>　從什麼時候開始咳嗽、有痰或容易喘？一天中哪個時段最明顯？</li>
        <li><strong>日常活動的變化</strong>　走路、爬樓梯或做家事時，哪一項比以前更費力？例如，現在走多遠就需要休息？</li>
        <li><strong>吸菸與生活環境</strong>　現在或過去是否吸菸？在家或工作時，是否經常接觸二手菸、粉塵或油煙？</li>
      </ol>
      <p><a class="text-link" href="team.html">查詢胸腔內科醫師與門診時間</a>　<a class="text-link" href="videos.html">觀看肺阻塞衛教影片</a></p>
      <h2>延伸閱讀</h2>
      <ul>
        <li><a class="text-link" href="https://sub.chimei.org.tw/57810/index.php/services/services02/services02-1" target="_blank" rel="noopener noreferrer">奇美醫院（永康院區）｜肺阻塞病人連續性照護</a></li>
        <li><a class="text-link" href="https://health99.hpa.gov.tw/media/public/pdf/21978.pdf" target="_blank" rel="noopener noreferrer">國民健康署｜台灣肺阻塞全方位照護手冊（PDF）</a></li>
        <li><a class="text-link" href="https://www.nfa.gov.tw/upload/cht/attachment/a8652c48d13ee8131af335a0e1179d28.pdf#page=6" target="_blank" rel="noopener noreferrer">消防署｜何時應立即撥打 119（PDF，第 6 頁）</a></li>
      </ul>
    `
  },
  {
    id: 'videos',
    title: '肺阻塞衛教影片',
    body: `
      <p>以下 9 個主題都有國語和台語版本。選擇語言後，會另開視窗，前往台灣胸腔暨重症加護醫學會網站觀看影片。</p>
      <p>用藥與氧氣治療請遵照醫囑。若不確定吸入器怎麼用，或氧氣流量應設多少，請先向照護團隊確認。</p>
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
      <p>想先了解肺阻塞的症狀與檢查方式，請參閱<a href="copd.html">認識肺阻塞</a>。</p>
      <p><a class="text-link" href="https://www.tspccm.org.tw/km/2540" target="_blank" rel="noopener noreferrer">台灣胸腔暨重症加護醫學會｜完整衛教影片目錄</a></p>
    `
  },
  {
    id: 'ids',
    title: '呼吸器依賴整合照護',
    body: `
      <p>「病情已經穩定了，為什麼還需要呼吸器？」病情好轉後，病人的呼吸能力可能還在恢復。醫療團隊會評估病人能否自行呼吸、需要多少協助，再與病人及家屬討論下一階段的照護安排。</p>
      <h2>不同病房與居家照護有什麼差別？</h2>
      <p>呼吸器依賴患者整合性照護（IDS）涵蓋以下四個階段。每位病人的恢復情形不同，有些人只會經歷其中幾個階段。</p>
      <ul>
        <li><strong>加護病房（ICU）</strong>　治療急重症，密切監測病人的呼吸與其他重要器官功能。</li>
        <li><strong>亞急性呼吸照護病房（RCC）</strong>　病情較穩定後，團隊協助病人進行呼吸訓練，評估能否逐步減少呼吸器的支持。</li>
        <li><strong>慢性呼吸照護病房（RCW）</strong>　病人若仍需長期使用呼吸器，團隊會持續照護，追蹤病情與呼吸能力的變化。</li>
        <li><strong>居家照護</strong>　團隊和家屬一起評估病人的狀況、居家環境、設備與照顧人力，討論返家照護是否合適。</li>
      </ul>
      <h2>轉床或返家前，先問清楚三件事</h2>
      <ol>
        <li>目前為什麼還需要呼吸器？什麼時候會再評估？</li>
        <li>下一階段的照護目標是什麼？家人可以怎麼配合？</li>
        <li>如果返家後仍需使用呼吸器，由哪個團隊接手？誰會教我們照顧病人、維護設備？遇到緊急狀況要聯絡誰？</li>
      </ol>
      <h2>準備轉入病房或安排居家護理</h2>
      <p>需要轉入病房時，請先查閱<a class="text-link" href="ward.html">慢性呼吸照護病房轉入流程與應備文件</a>。</p>
      <p>如果返家後還有管路照護等居家護理需求，可查詢佳里奇美居家護理所的<a href="https://sub.chimei.org.tw/3d300n/index.php/service/sv02" target="_blank" rel="noopener noreferrer">服務項目</a>與<a href="https://sub.chimei.org.tw/3d300n/index.php/service/sv04" target="_blank" rel="noopener noreferrer">申請方式</a>。居家呼吸器的照護安排，請在出院前另與原照護團隊確認。</p>
      <h2>照護流程</h2>
      <p>${carePlan}</p>
    `
  },
  {
    id: 'ward',
    title: '慢性呼吸照護病房',
    body: `
      <p><strong>想詢問床位或轉入事宜？</strong>請撥佳里奇美醫院 <a class="text-link" href="tel:+88667263333">(06) 726-3333</a>，由總機轉接慢性呼吸照護病房護理站。洽詢呼吸治療服務，請轉分機 <strong>37380</strong>。</p>
      <h2>哪些病人適合轉入？</h2>
      <p>病人度過急性期後，若仍需要長期使用呼吸器，醫師會評估是否適合轉入慢性呼吸照護病房（RCW）。入住後，醫師、護理師、呼吸治療師與個案管理師會共同照護病人，並與家屬討論後續安排。</p>
      <h2>轉入前要做哪些準備？</h2>
      <ol>
        <li><strong>留下聯絡方式。</strong>向護理站詢問床位，並留下聯絡人的姓名與電話，方便院方回覆。</li>
        <li><strong>確認評估結果與轉入日期。</strong>個案管理師會先了解病人的照護需求。請等醫師完成評估、院方確認床位與日期後，再和原照護團隊安排轉送。</li>
        <li><strong>核對應備文件。</strong>請向承辦人員確認是否需攜帶病人的健保卡、身分證、病歷摘要及轉診單，並詢問陪同辦理者要帶哪些證件。</li>
      </ol>
      <h2>探病時間與住院費用</h2>
      <p>來院前，請向病房確認當天的探病時段、人數限制與感染管制規定。詢問費用時，可請承辦人員分項說明健保給付、部分負擔、生活照護費與耗材費。</p>
      <p><a href="https://www.chimei.org.tw/main/cmh_department/54120/guide/32300/guide09.html" target="_blank" rel="noopener noreferrer">佳里奇美醫院住院須知</a>　<a href="https://www.chimei.org.tw/main/cmh_department/54120/guide/32300/guide09.html#data08" target="_blank" rel="noopener noreferrer">陪探病規定</a></p>
      <p><a class="text-link" href="ids.html">比較不同階段的呼吸照護</a></p>
      <h2>延伸閱讀</h2>
      <p>${carePlan}</p>
    `
  },
  {
    id: 'decision',
    title: '繼續插管或氣切？',
    body: `
      <p>病人插管後，即使病情逐漸穩定，短期內仍可能需要呼吸器。這時可以和醫師討論，繼續插管或改做氣切，各有什麼好處與風險？</p>
      <h2>兩種方式有什麼不同？</h2>
      <ul>
        <li><strong>繼續使用氣管內管（插管）</strong>　管子經由口腔或鼻腔進入氣管，可沿用原來的管路。放置時間長了，可能造成不適，也可能傷及口鼻黏膜或喉部。</li>
        <li><strong>接受氣管造口術（氣切）</strong>　醫師在頸部建立通往氣管的開口，放入氣切管。對部分病人而言，清潔口腔與照護呼吸道會較方便。手術有出血、感染等風險，術後也需要照護造口。</li>
      </ul>
      <h2>做了氣切，就能脫離呼吸器嗎？</h2>
      <p>氣切後仍可能需要呼吸器。即使病人已能自行呼吸，醫療團隊還要評估呼吸道是否暢通、病人能否自行咳痰，才能判斷是否適合移除氣切管。</p>
      <h2>和醫療團隊討論時，可以這樣問</h2>
      <p>醫病共享決策（SDM）需要醫療團隊說明各種選擇，也需要病人說出自己的意願。若病人暫時無法表達，家屬可以轉述病人過去談過的想法。</p>
      <ol>
        <li>以目前的病情，繼續插管或改做氣切，各有哪些好處與風險？</li>
        <li>病人最在意的是什麼？兩種方式對舒適度、溝通和日後照護各有什麼影響？</li>
        <li>做決定前，還需要哪些資訊？什麼時候可以再和團隊討論？</li>
      </ol>
      <h2>決策參考資料</h2>
      <ul>
        <li><a class="text-link" href="https://sub.chimei.org.tw/57560/index.php/info/info01/27-info01-3" target="_blank" rel="noopener noreferrer">奇美醫院胸腔外科｜認識氣切</a></li>
        <li><a class="text-link" href="https://sdm.tpech.gov.tw/xcsdm/cont?sid=0J215598903590433897&amp;xsmsid=0I344395713692901115" target="_blank" rel="noopener noreferrer">臺北市立聯合醫院｜氣切決策輔助工具</a></li>
        <li><a class="text-link" href="https://www.wanfang.gov.tw/departments/education/post/163f735897260fb9" target="_blank" rel="noopener noreferrer">萬芳醫院｜氣切管移除前的評估</a></li>
      </ul>
    `
  },
  {
    id: 'students',
    title: '實習生須知',
    body: `
      <p>參加長期呼吸照護學臨床實習前，請先確認報到地點、班別及臨床教師的聯絡方式。<strong>每天請提早 10 分鐘到單位，先向臨床教師報到。</strong></p>
      <h2>出發前，檢查服裝與隨身物品</h2>
      <ul>
        <li>依學校與單位規定穿著實習服、白袍和包鞋，佩戴學生證或實習證。</li>
        <li>攜帶聽診器與筆記本，其他物品盡量從簡。進入單位前，請將手機關機或調成震動。</li>
        <li>若身體不適、可能遲到，或需要早退、請假，請先聯絡臨床教師，依規定辦理請假與補實習。</li>
      </ul>
      <h2>在病房，保護病人安全與隱私</h2>
      <ul>
        <li><strong>先自我介紹。</strong>向病人說明自己的實習生身分，尊重病人是否願意讓實習生參與照護。</li>
        <li><strong>遵守感染管制規定。</strong>依單位規範執行手部衛生、使用防護裝備，並將廢棄物分類。</li>
        <li><strong>保護個人資料。</strong>蒐集學習資料前先告知臨床教師。筆記與作業請勿記載姓名、病歷號、床號或其他足以辨識病人身分的資訊。</li>
        <li><strong>操作前先確認。</strong>遇到不熟悉的處置，請先向臨床教師求助。侵入性處置須由臨床教師在場指導，並依標準流程執行。</li>
        <li><strong>協助轉達問題。</strong>病人或家屬詢問病情時，請臨床教師或照護團隊協助說明。切勿自行解釋病情或承諾治療結果。</li>
      </ul>
      <h2>離開前，完成紀錄與交班</h2>
      <p>完成當日工作與紀錄後，向臨床教師交班，逐項確認後續要追蹤的事項。課程、作業與評核日期請以當期實習通知為準。</p>
      <p><a href="courses.html">查看實習課程</a>　<a href="assessment.html">了解評核方式</a>　<a href="resources.html">下載學習單</a></p>
      <h2>延伸閱讀</h2>
      <p><a class="text-link" href="https://www.chimei.org.tw/main/cmh_department/59019/manual/%E7%97%85%E4%BA%BA%E6%AC%8A%E5%88%A9%E6%9B%B8.pdf" target="_blank" rel="noopener noreferrer">奇美醫院｜病人權利書（PDF）</a></p>
    `
  },
  {
    id: 'training',
    title: '臨床學習重點',
    body: `
      <p>「和昨天相比，病人今天的呼吸有什麼變化？」查房時，試著先說出你觀察到的現象，再向臨床教師說明判斷的依據。</p>
      <h2>從查房到交班，練習四件事</h2>
      <ol>
        <li><strong>確認今天的照護目標。</strong>和臨床教師討論病人目前需要哪些呼吸支持，以及今天要特別留意的變化。</li>
        <li><strong>描述床邊觀察。</strong>留意病人的呼吸情形與舒適度。觀察臨床教師如何評估病人的反應，再詢問這些發現會如何影響後續照護。</li>
        <li><strong>練習用白話說明。</strong>聽聽家屬在意什麼，觀察臨床教師如何解釋專業名詞、確認家屬是否理解。課後再與教師演練。</li>
        <li><strong>交班時說清楚變化。</strong>依序說明觀察到的變化、已回報的事項與後續追蹤重點，再請臨床教師指出需要補充的地方。</li>
      </ol>
      <h2>下次實習，想再練習什麼？</h2>
      <p>在學習單上寫下一件今天學會的事、一個仍有疑問的地方，以及下次想請臨床教師示範的內容。請勿記錄可辨識病人身分的資訊。</p>
      <p>正式學習目標、作業格式與評核標準，請依學校與臨床教師當期說明辦理。</p>
      <h2>課前閱讀</h2>
      <ul>
        <li><a class="text-link" href="students.html">實習生須知與報到準備</a></li>
        <li><a class="text-link" href="ids.html">呼吸器依賴整合照護的四個階段</a></li>
        <li><a class="text-link" href="decision.html">氣切與持續插管的醫病共享決策</a></li>
        <li><a href="resources.html">下載臨床實習學習單</a></li>
      </ul>
    `
  },
  {
    id: 'courses',
    title: '實習課程',
    body: `
      <p>在慢性呼吸照護病房（RCW）實習時，你會跟著臨床教師查房、觀察示範，並在個案討論中練習根據床邊觀察擬定照護計畫。</p>
      <h2>三項課程主題</h2>
      <ol>
        <li><strong>病房流程與團隊分工</strong>　認識病房的日常工作，透過<a href="ids.html">呼吸器依賴整合照護</a>了解病人為什麼轉入慢性呼吸照護病房，以及各專業人員如何分工。</li>
        <li><strong>病人評估與呼吸支持</strong>　在臨床教師帶領下，對照胸部影像與照護紀錄，觀察病人接受氧氣治療、人工呼吸道照護及各種呼吸支持時的反應。</li>
        <li><strong>肺部復原與出院準備</strong>　參與團隊討論，了解如何評估病人能否脫離呼吸器，以及病人與家屬返家前需要哪些協助。</li>
      </ol>
      <h2>個案討論前，準備一個問題</h2>
      <p>先閱讀<a href="training.html">臨床學習重點</a>，再用<a href="resources.html">空白學習單</a>記下觀察到的一項變化和想向臨床教師請教的問題。請略去可辨識病人身分的資訊。</p>
      <p>以上主題參考本組民國 114 年 9 月教學訓練計畫。課表與作業依當期通知為準，臨床操作範圍請先向臨床教師確認。</p>
    `
  },
  {
    id: 'assessment',
    title: '實習評核方式',
    body: `
      <p>實習開始時，請先向臨床教師確認當期的評分項目、配分、通過標準及作業繳交日期。</p>
      <h2>評分範例（民國 114 年 9 月）</h2>
      <p>下表依本組實習教學訓練計畫整理，<strong>僅適用於民國 114 年 9 月（2025 年 9 月）梯次</strong>。該梯次總分達 60 分即通過。</p>
      <table aria-label="民國 114 年 9 月實習評分範例">
        <thead><tr><th scope="col">評核項目</th><th scope="col">占比</th><th scope="col">評核內容</th></tr></thead>
        <tbody>
          <tr><th scope="row">實習表現與臨床技術</th><td>70%</td><td>依學習目標、實習紀錄與慢性呼吸照護臨床實習評值表評估。</td></tr>
          <tr><th scope="row">實習心得回饋</th><td>30%</td><td>回顧遇到的挑戰、團隊合作經驗與未來職涯方向。</td></tr>
        </tbody>
      </table>
      <h2>實習心得可以怎麼寫？</h2>
      <p>回想一次讓你印象深刻的團隊討論。當時遇到了什麼困難？你向誰請教？對方的回饋如何影響你的判斷？下次遇到類似情況，你會怎麼做？最後，談談這次經驗對未來職涯選擇的影響。</p>
      <p><a href="resources.html">下載臨床實習學習單</a></p>
    `
  },
  {
    id: 'resources',
    title: '學習單下載',
    body: `
      <p>這份臨床實習學習單可用來整理查房前的問題、床邊觀察與臨床教師的回饋。可直接用 A4 紙列印。</p>
      <p><a href="assets/internship.pdf" download="臨床實習學習單.pdf">下載空白學習單（PDF，共 1 頁）</a>　<a href="assets/internship.pdf" target="_blank" rel="noopener noreferrer">開啟 PDF 檔</a></p>
      <h2>如何使用學習單？</h2>
      <ol>
        <li><strong>查房前</strong>　勾選今天的學習主題，寫下一個想向臨床教師請教的問題。</li>
        <li><strong>討論後</strong>　記下觀察到的變化、判斷依據，以及臨床教師提醒你再確認的事項。</li>
        <li><strong>離開單位前</strong>　為下次實習訂一個具體目標，想想如何確認自己做到了。</li>
      </ol>
      <p><strong>請勿填寫姓名、病歷號、床號或其他足以辨識病人身分的資訊。</strong></p>
      <p>學習單僅供個人練習，本站不收件，也不儲存實習紀錄。正式作業與評值表請向學校或當期臨床教師領取。</p>
    `
  }
]

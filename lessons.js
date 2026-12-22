/* Nội dung chi tiết từng buổi học ngữ pháp.
   use:   [tiêu đề, giải thích, [[câu, IPA, ghi chú?], ...]]
   form:  [tên, công thức, câu ví dụ, IPA]
   build: [bước, giải thích, [gạch đầu dòng], câu ví dụ, IPA, ghi chú?]
   IPA theo giọng Anh–Mỹ. */
const LESSONS={
tb:{ov:"Chọn am, is, are theo đại từ nhân xưng hoặc danh từ làm chủ ngữ. To be là động từ nối: nó gắn chủ ngữ với một danh từ, một tính từ hoặc một trạng ngữ chỉ nơi chốn để giới thiệu, miêu tả hoặc nêu vị trí. Dạng của to be đổi theo chủ ngữ, nên bước đầu tiên luôn là xác định chủ ngữ thuộc ngôi nào, số ít hay số nhiều.",key:"S + am/is/are + bổ ngữ",
use:[
["Giới thiệu danh tính, nghề nghiệp","Sau to be là một cụm danh từ cho biết chủ ngữ là ai, làm gì.",[["I am a student.","/aɪ æm ə ˈstuːdənt/"],["She is my form teacher.","/ʃiː ɪz maɪ fɔːrm ˈtiːtʃər/"]]],
["Miêu tả đặc điểm, trạng thái","Sau to be là tính từ, không thêm động từ nào khác trước tính từ.",[["The soup is hot.","/ðə suːp ɪz hɑːt/"],["We are tired.","/wiː ɑːr ˈtaɪərd/"]]],
["Nêu vị trí và quê quán","Sau to be là trạng ngữ chỉ nơi chốn hoặc cụm be from + địa danh.",[["The keys are on the table.","/ðə kiːz ɑːr ɑːn ðə ˈteɪbəl/"],["Nam is from Hue.","/nɑːm ɪz frəm ˈhweɪ/"]]],
["Nói về tuổi, giờ và thời tiết","Dùng to be để nói tuổi; dùng chủ ngữ hình thức it cho giờ, ngày và thời tiết.",[["She is twelve.","/ʃiː ɪz twelv/"],["It is six o'clock.","/ɪt ɪz sɪks əˈklɑːk/"]]]],
form:[
["Khẳng định","I am · You / We / They are · He / She / It is","He is at home.","/hiː ɪz æt hoʊm/"],
["Phủ định","S + am/is/are + not","They are not ready.","/ðeɪ ɑːr nɑːt ˈredi/"],
["Nghi vấn","Am/Is/Are + S + …?","Is she your sister?","/ɪz ʃiː jʊr ˈsɪstər/"],
["Dạng rút gọn","I'm · You're · He's / She's · isn't · aren't","I'm not late.","/aɪm nɑːt leɪt/"]],
build:[
["Xác định ngôi và số của chủ ngữ","",["I → am","He, She, It và mọi danh từ số ít → is","You và mọi chủ ngữ số nhiều → are"],"My brother is a doctor.","/maɪ ˈbrʌðər ɪz ə ˈdɑːktər/","My brother = he → is"],
["Đặt to be ngay sau chủ ngữ","To be đứng trước bổ ngữ và không cần thêm trợ động từ nào khác trong câu khẳng định.",[],"The room is clean.","/ðə ruːm ɪz kliːn/"],
["Tạo câu phủ định và câu nghi vấn","To be tự đảm nhiệm vai trò trợ động từ:",["Câu phủ định: thêm not sau to be (S + to be + not)","Câu hỏi: đảo to be lên trước chủ ngữ, không thêm do/does","Câu mệnh lệnh thì khác: phủ định dùng Don't be (Don't be late); muốn nhấn mạnh có thể nói Do be careful"],"Are you busy? No, I am not.","/ɑːr juː ˈbɪzi? noʊ, aɪ æm nɑːt/"]]},

op:{ov:"Dùng me, you, him, her, it, us, them sau động từ hoặc sau giới từ.",key:"V / giới từ + me / you / him / her / it / us / them",
goal:["Mỗi đại từ nhân xưng có 2 dạng: dạng chủ ngữ (I, he, we…) và dạng tân ngữ.","Dạng tân ngữ dùng khi đại từ chịu tác động của động từ hoặc đứng sau giới từ.","Nhờ đại từ tân ngữ, người viết không phải lặp lại cùng một cụm danh từ ở câu kế tiếp."],
use:[
["Làm tân ngữ trực tiếp của động từ","Đại từ đứng ngay sau động từ, chỉ người hoặc vật chịu tác động.",[["I know her.","/aɪ noʊ hɜːr/"],["Please open it.","/pliːz ˈoʊpən ɪt/"]]],
["Đứng sau giới từ","Mọi giới từ đều đòi hỏi dạng tân ngữ ở phía sau, không có ngoại lệ.",[["This letter is for you.","/ðɪs ˈletər ɪz fɔːr juː/"],["Come with us.","/kʌm wɪð ʌs/"]]],
["Tránh lặp lại danh từ đã nhắc","Khi người đọc đã biết đối tượng, thay cụm danh từ bằng một đại từ tân ngữ.",[["I met Mai yesterday. I gave her the book.","/aɪ met maɪ ˈjestərdeɪ. aɪ ɡeɪv hɜːr ðə bʊk/"]]],
["Làm tân ngữ gián tiếp","Với các động từ như give, send, show, tân ngữ gián tiếp chỉ người nhận và đứng trước tân ngữ trực tiếp.",[["She sent me a postcard.","/ʃiː sent miː ə ˈpoʊstkɑːrd/"]]]],
form:[
["Cặp chủ ngữ – tân ngữ","I/me · you/you · he/him · she/her · it/it · we/us · they/them","We saw them, but they did not see us.","/wiː sɔː ðem, bʌt ðeɪ dɪd nɑːt siː ʌs/"],
["Sau động từ","S + V + tân ngữ","The dog follows me.","/ðə dɔːɡ ˈfɑːloʊz miː/"],
["Sau giới từ","giới từ + tân ngữ","Sit next to him.","/sɪt nekst tə hɪm/"]],
build:[
["Xác định vai trò của đại từ","Nếu đại từ thực hiện hành động thì dùng dạng chủ ngữ; nếu nhận hành động hoặc đứng sau giới từ thì dùng dạng tân ngữ.",[],"She calls me.","/ʃiː kɔːlz miː/","She thực hiện, me nhận"],
["Tìm từ đứng ngay trước đại từ","Trước đại từ là động từ hay giới từ thì vị trí đó bắt buộc dùng dạng tân ngữ.",[],"Listen to me.","/ˈlɪsən tə miː/"],
["Kiểm tra số và giống của đối tượng","",["Một người nam → him","Một người nữ → her","Vật hoặc con vật → it","Nhiều đối tượng → them"],"Where are my keys? I can't find them.","/wer ɑːr maɪ kiːz? aɪ kænt faɪnd ðem/","my keys → them"]]},

np:{ov:"Danh từ gọi tên người, vật, nơi chốn hay ý niệm. Danh từ đếm được có dạng số ít và số nhiều: phần lớn thêm -s/-es, một số đổi đuôi, một số biến đổi bất quy tắc.",key:"N số ít + -s / -es → N số nhiều",
use:[
["Gọi tên người, vật, nơi chốn","Danh từ làm chủ ngữ hoặc tân ngữ trong câu.",[["The teacher is kind.","/ðə ˈtiːtʃər ɪz kaɪnd/"],["I like this city.","/aɪ laɪk ðɪs ˈsɪti/"]]],
["Nói về nhiều hơn một","Dùng dạng số nhiều khi số lượng từ hai trở lên; động từ chia số nhiều.",[["My brothers are tall.","/maɪ ˈbrʌðərz ɑːr tɔːl/"],["There are three cats.","/ðer ɑːr θriː kæts/"]]],
["Đứng sau số đếm và từ chỉ lượng","Sau two, three, many, a few… danh từ đếm được luôn ở số nhiều.",[["I have two sisters.","/aɪ hæv tuː ˈsɪstərz/"],["Many students walk to school.","/ˈmeni ˈstuːdənts wɔːk tə skuːl/"]]],
["Nói chung về một loại","Dùng số nhiều, không có mạo từ.",[["Dogs are friendly.","/dɔːɡz ɑːr ˈfrendli/"]]]],
form:[
["Hầu hết danh từ","N + -s","books, pens","/bʊks, penz/"],
["Tận cùng -s, -ss, -sh, -ch, -x, -o","N + -es","boxes, potatoes","/ˈbɑːksɪz, pəˈteɪtoʊz/"],
["Phụ âm + y","bỏ y, thêm -ies","cities, babies","/ˈsɪtiz, ˈbeɪbiz/"],
["Tận cùng -f / -fe","đổi thành -ves","knives, leaves","/naɪvz, liːvz/"],
["Bất quy tắc","man → men · child → children · foot → feet · tooth → teeth","men, children, feet, teeth","/men, ˈtʃɪldrən, fiːt, tiːθ/"]],
build:[
["Kiểm tra danh từ có đếm được không","Chỉ danh từ đếm được mới có số nhiều. Water, money, advice không thêm -s.",[],"one apple, two apples","/wʌn ˈæpəl, tuː ˈæpəlz/"],
["Nhìn chữ cái cuối để chọn đuôi","",["-s, -sh, -ch, -x, -o → -es","Phụ âm + y → -ies; nguyên âm + y → chỉ thêm -s (boys, days)","-f/-fe → -ves (ngoại lệ: roof → roofs)"],"The boys are playing with their toys.","/ðə bɔɪz ɑːr ˈpleɪɪŋ wɪð ðer tɔɪz/"],
["Đọc đúng âm cuối","",["/s/ sau âm vô thanh p, t, k, f: cats, books","/z/ sau âm hữu thanh và nguyên âm: dogs, days","/ɪz/ sau âm s, z, ʃ, tʃ, dʒ: buses, watches, oranges"],"cats, dogs, buses","/kæts, dɔːɡz, ˈbʌsɪz/"]]},

cu:{ov:"Danh từ đếm được có số ít và số nhiều, đi với a/an hoặc số đếm. Danh từ không đếm được (chất lỏng, chất liệu, khái niệm trừu tượng) không có số nhiều và luôn đi với động từ số ít.",key:"a/an + N đếm được số ít · N-s · N không đếm được + V số ít",
use:[
["Danh từ đếm được","Đếm được từng cái; số ít cần a/an, the hoặc từ hạn định đi trước.",[["I have an orange.","/aɪ hæv ən ˈɔːrɪndʒ/"],["She bought two chairs.","/ʃiː bɔːt tuː tʃerz/"]]],
["Danh từ không đếm được","Không dùng a/an, không thêm -s; động từ chia số ít.",[["Water is important.","/ˈwɔːtər ɪz ɪmˈpɔːrtənt/"],["The information is useful.","/ði ˌɪnfərˈmeɪʃən ɪz ˈjuːsfəl/"]]],
["Đo lường danh từ không đếm được","Dùng cụm chỉ đơn vị: a cup of, a bottle of, a piece of, a kilo of…",[["Can I have a glass of water?","/kæn aɪ hæv ə ɡlæs əv ˈwɔːtər/"],["Let me give you a piece of advice.","/let miː ɡɪv juː ə piːs əv ədˈvaɪs/"]]],
["Từ chỉ lượng đi kèm","Many, a few đi với đếm được; much, a little đi với không đếm được; some, a lot of đi với cả hai.",[["I have a few friends and a little money.","/aɪ hæv ə fjuː frendz ənd ə ˈlɪtəl ˈmʌni/"]]]],
form:[
["Đếm được số ít","a / an / the + N","a book, an egg","/ə bʊk, ən eɡ/"],
["Đếm được số nhiều","số đếm / many / a few + N-s","three eggs","/θriː eɡz/"],
["Không đếm được","much / a little / some + N (V số ít)","some rice","/sʌm raɪs/"],
["Đơn vị đo","a + đơn vị + of + N","a bottle of milk","/ə ˈbɑːtəl əv mɪlk/"]],
build:[
["Hỏi: có đếm từng cái được không?","",["Đếm được: apple, chair, student, idea","Không đếm được: water, rice, money, music, advice, information, furniture, homework, luggage, news"],"Rice is cheap here.","/raɪs ɪz tʃiːp hɪr/"],
["Chọn mạo từ và động từ phù hợp","Không đếm được thì bỏ a/an và chia động từ số ít.",[],"The news is good.","/ðə nuːz ɪz ɡʊd/"],
["Muốn đếm thì thêm đơn vị","",[],"two cups of tea","/tuː kʌps əv tiː/"]]},

po:{ov:"Sở hữu cho biết vật thuộc về ai. Có ba cách: tính từ sở hữu đứng trước danh từ, đại từ sở hữu đứng một mình thay cho cả cụm, và 's gắn sau danh từ chỉ người.",key:"my/your/his/her/its/our/their + N · mine/yours/… · Người + 's + N",
use:[
["Tính từ sở hữu + danh từ","Luôn có danh từ theo sau; không đi kèm a/an/the.",[["This is my bike.","/ðɪs ɪz maɪ baɪk/"],["Their house is big.","/ðer haʊs ɪz bɪɡ/"]]],
["Đại từ sở hữu đứng một mình","Thay cho tính từ sở hữu + danh từ để khỏi lặp lại.",[["This bag is mine.","/ðɪs bæɡ ɪz maɪn/"],["Is that phone yours?","/ɪz ðæt foʊn jʊrz/"]]],
["Sở hữu cách 's","Gắn 's sau danh từ chỉ người hoặc con vật.",[["Lan's brother is a pilot.","/lɑːnz ˈbrʌðər ɪz ə ˈpaɪlət/"],["The cat's bowl is empty.","/ðə kæts boʊl ɪz ˈempti/"]]],
["Hỏi về sở hữu","Dùng Whose để hỏi của ai.",[["Whose book is this? It's Minh's.","/huːz bʊk ɪz ðɪs? ɪts mɪnz/"]]]],
form:[
["Tính từ sở hữu","my · your · his · her · its · our · their + N","her dress","/hɜːr dres/"],
["Đại từ sở hữu","mine · yours · his · hers · ours · theirs","The red car is ours.","/ðə red kɑːr ɪz ˈaʊərz/"],
["Danh từ số ít / số nhiều bất quy tắc","N + 's","the children's toys","/ðə ˈtʃɪldrənz tɔɪz/"],
["Danh từ số nhiều có -s","N-s + '","my parents' house","/maɪ ˈperənts haʊs/"]],
build:[
["Xác định người sở hữu","Ai là chủ? Chọn từ tương ứng: I → my/mine, she → her/hers, they → their/theirs…",[],"Mai has a cat. Her cat is white.","/maɪ hæz ə kæt. hɜːr kæt ɪz waɪt/"],
["Có danh từ theo sau hay không","Có danh từ → tính từ sở hữu; không có → đại từ sở hữu.",[],"It's her pen. The pen is hers.","/ɪts hɜːr pen. ðə pen ɪz hɜːrz/"],
["Tránh lỗi hay gặp","",["its (của nó) khác it's (= it is)","Không viết “the bag of Lan”, hãy viết Lan's bag","Đại từ sở hữu không có dấu nháy: yours, hers, ours"],"The dog wagged its tail.","/ðə dɔːɡ wæɡd ɪts teɪl/"]]},

tt:{ov:"Từ chỉ định giúp chỉ ra người hoặc vật cụ thể, dựa vào khoảng cách (gần hay xa người nói) và số lượng (một hay nhiều).",key:"this / that + N số ít · these / those + N số nhiều",
use:[
["Chỉ vật ở gần","This (số ít), these (số nhiều) cho vật ngay bên cạnh, trên tay.",[["This is my phone.","/ðɪs ɪz maɪ foʊn/"],["These cookies are delicious.","/ðiːz ˈkʊkiz ɑːr dɪˈlɪʃəs/"]]],
["Chỉ vật ở xa","That (số ít), those (số nhiều) cho vật ở xa người nói.",[["Look at that bird!","/lʊk æt ðæt bɜːrd/"],["Those shoes are expensive.","/ðoʊz ʃuːz ɑːr ɪkˈspensɪv/"]]],
["Giới thiệu người","Dùng This is… để giới thiệu ai đó, kể cả khi nói điện thoại.",[["This is my friend, Hoa.","/ðɪs ɪz maɪ frend, hwɑː/"],["Hello, this is Nam speaking.","/həˈloʊ, ðɪs ɪz nɑːm ˈspiːkɪŋ/"]]],
["Nói về thời gian","This cho hiện tại, gần; that cho thời điểm đã qua.",[["I am busy this week.","/aɪ æm ˈbɪzi ðɪs wiːk/"],["That day was wonderful.","/ðæt deɪ wʌz ˈwʌndərfəl/"]]]],
form:[
["Gần, số ít","this + N số ít + is","this book","/ðɪs bʊk/"],
["Gần, số nhiều","these + N số nhiều + are","these books","/ðiːz bʊks/"],
["Xa, số ít","that + N số ít + is","that house","/ðæt haʊs/"],
["Xa, số nhiều","those + N số nhiều + are","those houses","/ðoʊz ˈhaʊzɪz/"]],
build:[
["Xét khoảng cách","Gần → this/these; xa → that/those.",[],"This chair here, that chair over there.","/ðɪs tʃer hɪr, ðæt tʃer ˈoʊvər ðer/"],
["Xét số lượng","Một → this/that; nhiều → these/those, và chia động từ theo.",[],"These are my pens.","/ðiːz ɑːr maɪ penz/"],
["Phát âm chuẩn","",["this /ðɪs/ (i ngắn) khác these /ðiːz/ (i dài, kết thúc bằng /z/)","Âm /ð/: đặt lưỡi giữa hai hàm răng, rung dây thanh"],"this, these","/ðɪs, ðiːz/"]]},

ar:{ov:"Mạo từ đứng trước danh từ. A/an là mạo từ không xác định, dùng khi nhắc tới một vật bất kỳ hoặc nhắc lần đầu. The là mạo từ xác định, dùng khi người nghe biết rõ vật nào.",key:"a/an + N đếm được số ít · the + N đã xác định",
use:[
["A/an: nhắc lần đầu, một cái bất kỳ","",[["I saw a dog in the park.","/aɪ sɔː ə dɔːɡ ɪn ðə pɑːrk/"],["She wants an apple.","/ʃiː wɑːnts ən ˈæpəl/"]]],
["A/an: nói nghề nghiệp","Trước nghề nghiệp luôn cần a/an.",[["My mother is a nurse.","/maɪ ˈmʌðər ɪz ə nɜːrs/"],["He is an engineer.","/hiː ɪz ən ˌendʒɪˈnɪr/"]]],
["The: vật đã nhắc hoặc cả hai bên đều biết","",[["I bought a shirt. The shirt is blue.","/aɪ bɔːt ə ʃɜːrt. ðə ʃɜːrt ɪz bluː/"],["Please close the door.","/pliːz kloʊz ðə dɔːr/"]]],
["The: vật duy nhất","Mặt trời, mặt trăng, Trái Đất…",[["The sun is very bright.","/ðə sʌn ɪz ˈveri braɪt/"],["The moon goes around the Earth.","/ðə muːn ɡoʊz əˈraʊnd ði ɜːrθ/"]]],
["Không dùng mạo từ","Khi nói chung với danh từ số nhiều hoặc không đếm được; trước bữa ăn, môn học, tên riêng.",[["I like music.","/aɪ laɪk ˈmjuːzɪk/"],["We have lunch at noon.","/wiː hæv lʌntʃ æt nuːn/"]]]],
form:[
["a","a + âm phụ âm","a car, a university","/ə kɑːr, ə ˌjuːnɪˈvɜːrsəti/"],
["an","an + âm nguyên âm","an egg, an hour","/ən eɡ, ən ˈaʊər/"],
["the","the + N đã xác định (số ít, số nhiều, không đếm được)","the books on the shelf","/ðə bʊks ɑːn ðə ʃelf/"]],
build:[
["Danh từ đếm được số ít, chưa xác định?","Dùng a/an. Không để danh từ đếm được số ít đứng một mình.",[],"I have a car.","/aɪ hæv ə kɑːr/"],
["Chọn a hay an theo âm đầu","Dựa vào âm, không dựa vào chữ cái.",["an hour, an honest man (h câm)","a university, a European (âm /j/)"],"It took an hour.","/ɪt tʊk ən ˈaʊər/"],
["Đã xác định hoặc duy nhất?","Dùng the. Đọc /ðə/ trước phụ âm, /ði/ trước nguyên âm.",[],"the apple, the banana","/ði ˈæpəl, ðə bəˈnænə/"]]},

sa:{ov:"Lượng từ cho biết số lượng không chính xác. Some/any chọn theo loại câu; many/much chọn theo loại danh từ.",key:"some/any + N · many + N đếm được số nhiều · much + N không đếm được",
use:[
["Some trong câu khẳng định","Một vài, một ít; dùng được với cả hai loại danh từ.",[["I need some eggs.","/aɪ niːd sʌm eɡz/"],["There is some milk in the fridge.","/ðer ɪz sʌm mɪlk ɪn ðə frɪdʒ/"]]],
["Some trong lời mời, đề nghị","Dù là câu hỏi, lời mời vẫn dùng some.",[["Would you like some tea?","/wʊd juː laɪk sʌm tiː/"],["Can I have some water, please?","/kæn aɪ hæv sʌm ˈwɔːtər, pliːz/"]]],
["Any trong câu phủ định và câu hỏi","",[["I don't have any money.","/aɪ doʊnt hæv ˈeni ˈmʌni/"],["Are there any questions?","/ɑːr ðer ˈeni ˈkwestʃənz/"]]],
["Many và much","Many cho danh từ đếm được, much cho không đếm được; much thường dùng trong câu phủ định và câu hỏi.",[["How many brothers do you have?","/haʊ ˈmeni ˈbrʌðərz duː juː hæv/"],["We don't have much time.","/wiː doʊnt hæv mʌtʃ taɪm/"]]]],
form:[
["Khẳng định","S + V + some + N","I have some books.","/aɪ hæv sʌm bʊks/"],
["Phủ định / câu hỏi","not … any + N · Any + N …?","Do you have any pets?","/duː juː hæv ˈeni pets/"],
["Đếm được","many / How many + N-s","How many people?","/haʊ ˈmeni ˈpiːpəl/"],
["Không đếm được","much / How much + N","How much sugar?","/haʊ mʌtʃ ˈʃʊɡər/"]],
build:[
["Xác định loại câu","Khẳng định, lời mời → some; phủ định, câu hỏi → any.",[],"I have some, but she doesn't have any.","/aɪ hæv sʌm, bʌt ʃiː ˈdʌzənt hæv ˈeni/"],
["Xác định loại danh từ","Đếm được → many; không đếm được → much.",[],"many cars, much traffic","/ˈmeni kɑːrz, mʌtʃ ˈtræfɪk/"],
["Câu khẳng định: ưu tiên a lot of","Trong câu khẳng định, a lot of tự nhiên hơn much/many.",[],"She drinks a lot of coffee.","/ʃiː drɪŋks ə lɑːt əv ˈkɔːfi/"]]},

aa:{ov:"Tính từ miêu tả danh từ (người, vật như thế nào). Trạng từ cách thức miêu tả động từ (hành động diễn ra như thế nào), thường tạo bằng tính từ + -ly.",key:"adj + N · be + adj · V + adv",
use:[
["Tính từ đứng trước danh từ","Tính từ không thêm -s và đứng trước danh từ (ngược với tiếng Việt).",[["She has a beautiful voice.","/ʃiː hæz ə ˈbjuːtɪfəl vɔɪs/"],["It is a small room.","/ɪt ɪz ə smɔːl ruːm/"]]],
["Tính từ sau to be và động từ cảm giác","Sau be, look, feel, taste, smell, sound, seem dùng tính từ.",[["You look happy.","/juː lʊk ˈhæpi/"],["This cake tastes good.","/ðɪs keɪk teɪsts ɡʊd/"]]],
["Trạng từ bổ nghĩa cho động từ","Thường đứng sau động từ hoặc sau tân ngữ.",[["He drives carefully.","/hiː draɪvz ˈkerfəli/"],["She speaks English fluently.","/ʃiː spiːks ˈɪŋɡlɪʃ ˈfluːəntli/"]]],
["Trạng từ bổ nghĩa cho tính từ","Very, really, quite đứng trước tính từ.",[["The test was really easy.","/ðə test wʌz ˈriːəli ˈiːzi/"]]]],
form:[
["Thường","adj + -ly","slowly, quickly","/ˈsloʊli, ˈkwɪkli/"],
["Tận cùng -y","bỏ y + -ily","happily, easily","/ˈhæpɪli, ˈiːzəli/"],
["Tận cùng -le","bỏ e + -y","gently, simply","/ˈdʒentli, ˈsɪmpli/"],
["Bất quy tắc","good → well · fast → fast · hard → hard · late → late","well, fast, hard, late","/wel, fæst, hɑːrd, leɪt/"]],
build:[
["Hỏi: từ này bổ nghĩa cho gì?","Cho danh từ → tính từ; cho động từ → trạng từ.",[],"She is a quick runner. She runs quickly.","/ʃiː ɪz ə kwɪk ˈrʌnər. ʃiː rʌnz ˈkwɪkli/"],
["Kiểm tra động từ cảm giác","Look, feel, taste… + tính từ, không dùng trạng từ.",[],"I feel tired.","/aɪ fiːl ˈtaɪərd/"],
["Cẩn thận từ dễ nhầm","",["hard (chăm chỉ) khác hardly (hầu như không)","late (muộn) khác lately (gần đây)","friendly, lovely là tính từ dù có đuôi -ly"],"He works hard.","/hiː wɜːrks hɑːrd/"]]},

af:{ov:"Trạng từ tần suất cho biết một việc xảy ra thường xuyên đến mức nào. Hay dùng với thì hiện tại đơn để nói về thói quen.",key:"S + trạng từ tần suất + V thường · S + be + trạng từ tần suất",
use:[
["Nói về thói quen","Đặt trước động từ thường.",[["I always get up at six.","/aɪ ˈɔːlweɪz ɡet ʌp æt sɪks/"],["She often reads before bed.","/ʃiː ˈɔːfən riːdz bɪˈfɔːr bed/"]]],
["Đi với to be","Đặt sau am/is/are.",[["He is never late.","/hiː ɪz ˈnevər leɪt/"],["They are usually happy.","/ðeɪ ɑːr ˈjuːʒuəli ˈhæpi/"]]],
["Trong câu phủ định và câu hỏi","Đặt sau don't/doesn't; trong câu hỏi đặt sau chủ ngữ.",[["I don't often eat out.","/aɪ doʊnt ˈɔːfən iːt aʊt/"],["Do you ever play tennis?","/duː juː ˈevər pleɪ ˈtenɪs/"]]],
["Hỏi tần suất","How often…? trả lời bằng trạng từ hoặc cụm once a week, every day…",[["How often do you exercise? Three times a week.","/haʊ ˈɔːfən duː juː ˈeksərsaɪz? θriː taɪmz ə wiːk/"]]]],
form:[
["Mức độ","always 100% · usually 90% · often 70% · sometimes 50% · rarely 10% · never 0%","I sometimes cook dinner.","/aɪ ˈsʌmtaɪmz kʊk ˈdɪnər/"],
["Với động từ thường","S + adv + V","We usually walk to school.","/wiː ˈjuːʒuəli wɔːk tə skuːl/"],
["Với to be","S + be + adv","She is always kind.","/ʃiː ɪz ˈɔːlweɪz kaɪnd/"]],
build:[
["Xác định mức độ thường xuyên","Chọn trạng từ theo tỉ lệ phần trăm.",[],"I rarely drink coffee.","/aɪ ˈrerli drɪŋk ˈkɔːfi/"],
["Xác định loại động từ","Động từ thường → trạng từ đứng trước; to be → đứng sau.",[],"He often plays games. He is often tired.","/hiː ˈɔːfən pleɪz ɡeɪmz. hiː ɪz ˈɔːfən ˈtaɪərd/"],
["Không dùng never với not","Never đã mang nghĩa phủ định.",[],"I never eat meat.","/aɪ ˈnevər iːt miːt/"]]},

pr:{ov:"At, in, on là ba giới từ cơ bản dùng cho cả thời gian và nơi chốn. Quy tắc chung: at cho một điểm cụ thể, on cho bề mặt và ngày, in cho không gian bao quanh và khoảng thời gian dài.",key:"at (điểm) · on (bề mặt, ngày) · in (bên trong, khoảng dài)",
use:[
["At: giờ và địa điểm cụ thể","",[["The class starts at eight.","/ðə klæs stɑːrts æt eɪt/"],["I'll meet you at the bus stop.","/aɪl miːt juː æt ðə bʌs stɑːp/"]]],
["On: ngày, thứ và bề mặt","",[["My birthday is on Friday.","/maɪ ˈbɜːrθdeɪ ɪz ɑːn ˈfraɪdeɪ/"],["The book is on the desk.","/ðə bʊk ɪz ɑːn ðə desk/"]]],
["In: tháng, năm, buổi và không gian bao quanh","",[["We go on holiday in July.","/wiː ɡoʊ ɑːn ˈhɑːlədeɪ ɪn dʒʊˈlaɪ/"],["The milk is in the fridge.","/ðə mɪlk ɪz ɪn ðə frɪdʒ/"]]],
["Các giới từ vị trí khác","under, next to, between, behind, in front of, opposite.",[["The cat is under the table.","/ðə kæt ɪz ˈʌndər ðə ˈteɪbəl/"],["The bank is next to the post office.","/ðə bæŋk ɪz nekst tə ðə poʊst ˈɔːfɪs/"]]]],
form:[
["Thời gian","at 7 o'clock, at night · on Monday, on 2 May · in June, in 2025, in the morning","I sleep at night.","/aɪ sliːp æt naɪt/"],
["Nơi chốn","at home, at school · on the wall, on the floor · in the room, in Hanoi","She lives in Hanoi.","/ʃiː lɪvz ɪn hæˈnɔɪ/"]],
build:[
["Thời gian: xét độ dài","Giờ → at; ngày, thứ → on; tháng, năm, mùa, buổi → in.",[],"at nine o'clock on Monday in March","/æt naɪn əˈklɑːk ɑːn ˈmʌndeɪ ɪn mɑːrtʃ/"],
["Nơi chốn: xét hình dạng","Điểm → at; bề mặt → on; không gian bao quanh → in.",[],"at the door, on the wall, in the box","/æt ðə dɔːr, ɑːn ðə wɔːl, ɪn ðə bɑːks/"],
["Học thuộc ngoại lệ","",["at night, at the weekend, at Christmas","in the morning / afternoon / evening","on the bus, on the train; nhưng in a car, in a taxi"],"See you at the weekend!","/siː juː æt ðə ˈwiːkend/"]]},

ps:{ov:"Thì hiện tại đơn diễn tả thói quen, sự thật hiển nhiên và lịch trình cố định. Với he/she/it và danh từ số ít, động từ thêm -s/-es.",key:"S + V(s/es)",
use:[
["Thói quen, hành động lặp lại","",[["I drink coffee every morning.","/aɪ drɪŋk ˈkɔːfi ˈevri ˈmɔːrnɪŋ/"],["She walks to work.","/ʃiː wɔːks tə wɜːrk/"]]],
["Sự thật hiển nhiên","",[["Water boils at 100 degrees.","/ˈwɔːtər bɔɪlz æt wʌn ˈhʌndrəd dɪˈɡriːz/"],["The sun rises in the east.","/ðə sʌn ˈraɪzɪz ɪn ði iːst/"]]],
["Lịch trình, thời gian biểu","Tàu xe, giờ học, giờ chiếu phim…",[["The train leaves at seven.","/ðə treɪn liːvz æt ˈsevən/"],["The film starts at nine.","/ðə fɪlm stɑːrts æt naɪn/"]]],
["Sở thích, trạng thái","Với like, love, know, want, need…",[["He likes football.","/hiː laɪks ˈfʊtbɔːl/"],["I know the answer.","/aɪ noʊ ði ˈænsər/"]]]],
form:[
["Khẳng định","I / You / We / They + V · He / She / It + V-s/es","He plays the guitar.","/hiː pleɪz ðə ɡɪˈtɑːr/"],
["Phủ định","S + don't / doesn't + V","She doesn't eat meat.","/ʃiː ˈdʌzənt iːt miːt/"],
["Nghi vấn","Do / Does + S + V?","Do you speak English?","/duː juː spiːk ˈɪŋɡlɪʃ/"],
["Dấu hiệu","always, usually, often, every day, on Mondays","We meet every Sunday.","/wiː miːt ˈevri ˈsʌndeɪ/"]],
build:[
["Xác định chủ ngữ","He/She/It và danh từ số ít → động từ thêm -s/-es.",[],"My father works in a bank.","/maɪ ˈfɑːðər wɜːrks ɪn ə bæŋk/"],
["Thêm đuôi đúng chính tả","",["Thường: + -s (works, plays)","-s, -sh, -ch, -x, -o: + -es (watches, goes)","Phụ âm + y: → -ies (study → studies)","have → has"],"She studies every night.","/ʃiː ˈstʌdiz ˈevri naɪt/"],
["Phủ định và câu hỏi mượn do/does","Sau do/does/don't/doesn't, động từ trở về nguyên mẫu.",[],"Does he live here? Yes, he does.","/dʌz hiː lɪv hɪr? jes, hiː dʌz/"]]},

lv:{ov:"Sau các động từ chỉ sở thích như like, love, enjoy, hate, don't mind, động từ theo sau ở dạng V-ing (danh động từ). Riêng would like đi với to V.",key:"S + like / love / enjoy / hate + V-ing",
use:[
["Nói điều mình thích","",[["I like swimming.","/aɪ laɪk ˈswɪmɪŋ/"],["She loves cooking for her family.","/ʃiː lʌvz ˈkʊkɪŋ fɔːr hɜːr ˈfæməli/"]]],
["Nói điều mình không thích","",[["He hates waiting.","/hiː heɪts ˈweɪtɪŋ/"],["I don't like getting up early.","/aɪ doʊnt laɪk ˈɡetɪŋ ʌp ˈɜːrli/"]]],
["Enjoy và don't mind","Hai động từ này chỉ đi với V-ing.",[["We enjoy travelling.","/wiː ɪnˈdʒɔɪ ˈtrævəlɪŋ/"],["I don't mind helping you.","/aɪ doʊnt maɪnd ˈhelpɪŋ juː/"]]],
["Would like + to V","Diễn tả mong muốn một cách lịch sự, khác với like (thích nói chung).",[["I would like to order now.","/aɪ wʊd laɪk tə ˈɔːrdər naʊ/"],["Would you like to come?","/wʊd juː laɪk tə kʌm/"]]]],
form:[
["Thích / ghét","S + like / love / enjoy / hate + V-ing","They love dancing.","/ðeɪ lʌv ˈdænsɪŋ/"],
["Không phiền","S + don't mind + V-ing","She doesn't mind working late.","/ʃiː ˈdʌzənt maɪnd ˈwɜːrkɪŋ leɪt/"],
["Mong muốn","S + would like + to V","I'd like to try it.","/aɪd laɪk tə traɪ ɪt/"]],
build:[
["Xác định ý muốn nói","Sở thích chung → V-ing; mong muốn lúc này → would like to V.",[],"I like reading, but now I'd like to sleep.","/aɪ laɪk ˈriːdɪŋ, bʌt naʊ aɪd laɪk tə sliːp/"],
["Thêm -ing đúng chính tả","",["Thường: + -ing (read → reading)","Tận cùng e câm: bỏ e (dance → dancing)","Một nguyên âm + một phụ âm: gấp đôi (swim → swimming, run → running)","-ie → -ying (lie → lying)"],"He is good at running.","/hiː ɪz ɡʊd æt ˈrʌnɪŋ/"],
["Chia động từ sở thích theo chủ ngữ","He/she/it → likes, loves, enjoys, hates.",[],"My sister enjoys painting.","/maɪ ˈsɪstər ɪnˈdʒɔɪz ˈpeɪntɪŋ/"]]},

pc:{ov:"Thì hiện tại tiếp diễn diễn tả hành động đang xảy ra lúc nói, việc tạm thời quanh thời điểm hiện tại, hoặc kế hoạch gần đã sắp xếp.",key:"S + am/is/are + V-ing",
use:[
["Đang xảy ra lúc nói","",[["I am watching TV now.","/aɪ æm ˈwɑːtʃɪŋ ˌtiːˈviː naʊ/"],["Look! It is snowing.","/lʊk! ɪt ɪz ˈsnoʊɪŋ/"]]],
["Việc tạm thời","Đang diễn ra trong giai đoạn này, không phải thói quen lâu dài.",[["She is staying with her aunt this month.","/ʃiː ɪz ˈsteɪɪŋ wɪð hɜːr ænt ðɪs mʌnθ/"]]],
["Kế hoạch tương lai đã sắp xếp","Thường kèm mốc thời gian tương lai.",[["We are flying to Da Nang tomorrow.","/wiː ɑːr ˈflaɪɪŋ tə dɑː ˈnɑːŋ təˈmɑːroʊ/"]]],
["Thay đổi, xu hướng","",[["The weather is getting colder.","/ðə ˈweðər ɪz ˈɡetɪŋ ˈkoʊldər/"]]]],
form:[
["Khẳng định","S + am/is/are + V-ing","They are playing football.","/ðeɪ ɑːr ˈpleɪɪŋ ˈfʊtbɔːl/"],
["Phủ định","S + am/is/are + not + V-ing","He isn't working today.","/hiː ˈɪzənt ˈwɜːrkɪŋ təˈdeɪ/"],
["Nghi vấn","Am/Is/Are + S + V-ing?","Are you listening?","/ɑːr juː ˈlɪsənɪŋ/"],
["Dấu hiệu","now, right now, at the moment, look!, listen!","Listen! The baby is crying.","/ˈlɪsən! ðə ˈbeɪbi ɪz ˈkraɪɪŋ/"]],
build:[
["Chọn am/is/are theo chủ ngữ","Giống bài To be.",[],"I am cooking. She is reading.","/aɪ æm ˈkʊkɪŋ. ʃiː ɪz ˈriːdɪŋ/"],
["Thêm -ing vào động từ","Áp dụng quy tắc chính tả: dance → dancing, sit → sitting.",[],"He is sitting next to me.","/hiː ɪz ˈsɪtɪŋ nekst tə miː/"],
["Không dùng với động từ trạng thái","know, like, love, want, need, believe, understand thường không chia tiếp diễn.",[],"I understand you.","/aɪ ˌʌndərˈstænd juː/","Không nói: I am understanding you"]]},

wo:{ov:"Câu tiếng Anh có trật tự khá cố định: Chủ ngữ – Động từ – Tân ngữ – Nơi chốn – Thời gian. Tính từ đứng trước danh từ, khác hẳn tiếng Việt.",key:"S + V + O + nơi chốn + thời gian",
use:[
["Câu cơ bản S + V + O","Chủ ngữ luôn phải có, động từ đứng ngay sau.",[["Linh reads books.","/lɪn riːdz bʊks/"],["We play badminton.","/wiː pleɪ ˈbædmɪntən/"]]],
["Thêm nơi chốn rồi thời gian","Nơi chốn đứng trước thời gian.",[["I study English at home every evening.","/aɪ ˈstʌdi ˈɪŋɡlɪʃ æt hoʊm ˈevri ˈiːvnɪŋ/"]]],
["Tính từ trước danh từ","“Chiếc xe màu đỏ” = a red car.",[["She has a new phone.","/ʃiː hæz ə nuː foʊn/"],["They live in a big house.","/ðeɪ lɪv ɪn ə bɪɡ haʊs/"]]],
["Không tách động từ và tân ngữ","Trạng từ không chen vào giữa động từ và tân ngữ.",[["He speaks English very well.","/hiː spiːks ˈɪŋɡlɪʃ ˈveri wel/"]]]],
form:[
["Cơ bản","S + V (+ O)","Birds fly. Cats eat fish.","/bɜːrdz flaɪ. kæts iːt fɪʃ/"],
["Đầy đủ","S + V + O + nơi chốn + thời gian","She met her friends at the café yesterday.","/ʃiː met hɜːr frendz æt ðə kæˈfeɪ ˈjestərdeɪ/"],
["Cụm danh từ","(mạo từ) + tính từ + danh từ","a beautiful old house","/ə ˈbjuːtɪfəl oʊld haʊs/"]],
build:[
["Tìm chủ ngữ và động từ","Ai làm gì? Đặt chủ ngữ đầu câu, động từ ngay sau.",[],"My mother cooks.","/maɪ ˈmʌðər kʊks/"],
["Thêm tân ngữ","Cái gì hoặc ai chịu tác động.",[],"My mother cooks dinner.","/maɪ ˈmʌðər kʊks ˈdɪnər/"],
["Thêm nơi chốn rồi thời gian","",[],"My mother cooks dinner in the kitchen every day.","/maɪ ˈmʌðər kʊks ˈdɪnər ɪn ðə ˈkɪtʃən ˈevri deɪ/"]]},

nq:{ov:"Câu phủ định và câu hỏi Yes/No dùng trợ động từ. Nếu câu có to be hoặc động từ khuyết thiếu (can, will…), chính nó làm trợ động từ; nếu là động từ thường, mượn do/does/did.",key:"S + trợ động từ + not + V · Trợ động từ + S + V?",
use:[
["Câu có to be","Thêm not sau to be; đảo to be lên đầu để hỏi.",[["She is not at home.","/ʃiː ɪz nɑːt æt hoʊm/"],["Are they students?","/ɑːr ðeɪ ˈstuːdənts/"]]],
["Câu có can, will, should…","Thêm not sau động từ khuyết thiếu; đảo lên đầu để hỏi.",[["I can't swim.","/aɪ kænt swɪm/"],["Will you come?","/wɪl juː kʌm/"]]],
["Câu có động từ thường","Mượn do/does (hiện tại) hoặc did (quá khứ); động từ chính về nguyên mẫu.",[["He doesn't like tea.","/hiː ˈdʌzənt laɪk tiː/"],["Did you see the match?","/dɪd juː siː ðə mætʃ/"]]],
["Trả lời ngắn","Dùng lại trợ động từ của câu hỏi.",[["Do you like pho? Yes, I do.","/duː juː laɪk fʌ? jes, aɪ duː/"],["Is it cold? No, it isn't.","/ɪz ɪt koʊld? noʊ, ɪt ˈɪzənt/"]]]],
form:[
["To be","S + am/is/are + not · Am/Is/Are + S …?","Is he busy?","/ɪz hiː ˈbɪzi/"],
["Động từ khuyết thiếu","S + can/will + not + V · Can/Will + S + V?","Can she drive?","/kæn ʃiː draɪv/"],
["Động từ thường","S + don't/doesn't/didn't + V · Do/Does/Did + S + V?","Does it work?","/dʌz ɪt wɜːrk/"]],
build:[
["Tìm động từ trong câu khẳng định","Đó là to be, động từ khuyết thiếu hay động từ thường?",[],"She works here.","/ʃiː wɜːrks hɪr/"],
["Chọn trợ động từ","To be hoặc khuyết thiếu → dùng chính nó; động từ thường → do/does/did.",[],"She doesn't work here.","/ʃiː ˈdʌzənt wɜːrk hɪr/"],
["Đưa động từ chính về nguyên mẫu","Thì và ngôi đã nằm ở trợ động từ.",[],"Does she work here?","/dʌz ʃiː wɜːrk hɪr/"]]},

wh:{ov:"Câu hỏi Wh- dùng để hỏi thông tin cụ thể. Đặt từ để hỏi lên đầu, sau đó dùng trật tự giống câu hỏi Yes/No.",key:"Wh- + trợ động từ + S + V?",
use:[
["Hỏi sự vật, hành động: What","",[["What is your name?","/wʌt ɪz jʊr neɪm/"],["What do you do?","/wʌt duː juː duː/"]]],
["Hỏi nơi chốn và thời gian: Where, When","",[["Where do you live?","/wer duː juː lɪv/"],["When does the shop open?","/wen dʌz ðə ʃɑːp ˈoʊpən/"]]],
["Hỏi người và lý do: Who, Why","",[["Who is your teacher?","/huː ɪz jʊr ˈtiːtʃər/"],["Why are you late?","/waɪ ɑːr juː leɪt/"]]],
["Hỏi cách thức và số lượng: How","How, how old, how much, how many, how often, how long.",[["How old are you?","/haʊ oʊld ɑːr juː/"],["How much is this shirt?","/haʊ mʌtʃ ɪz ðɪs ʃɜːrt/"]]]],
form:[
["Với to be","Wh- + am/is/are + S?","Where is the station?","/wer ɪz ðə ˈsteɪʃən/"],
["Với động từ thường","Wh- + do/does/did + S + V?","What time do you get up?","/wʌt taɪm duː juː ɡet ʌp/"],
["Hỏi chủ ngữ","Who / What + V (không dùng do)","Who lives here?","/huː lɪvz hɪr/"]],
build:[
["Xác định thông tin cần hỏi","Người → who; vật → what; nơi → where; lúc nào → when; lý do → why; cách → how.",[],"She lives in Hue.","/ʃiː lɪvz ɪn ˈhweɪ/","Cần hỏi nơi chốn → Where"],
["Viết câu hỏi Yes/No trước","",[],"Does she live in Hue?","/dʌz ʃiː lɪv ɪn ˈhweɪ/"],
["Bỏ phần thông tin, đặt từ để hỏi lên đầu","",[],"Where does she live?","/wer dʌz ʃiː lɪv/"]]},

th:{ov:"There is / There are dùng để nói ở đâu đó có cái gì, giới thiệu sự tồn tại của người hoặc vật. Động từ chia theo danh từ đứng ngay sau.",key:"There is + N số ít / không đếm được · There are + N số nhiều",
use:[
["Giới thiệu vật tồn tại","",[["There is a park near my house.","/ðer ɪz ə pɑːrk nɪr maɪ haʊs/"],["There are two bedrooms in the flat.","/ðer ɑːr tuː ˈbedruːmz ɪn ðə flæt/"]]],
["Với danh từ không đếm được","Luôn dùng There is.",[["There is some juice in the bottle.","/ðer ɪz sʌm dʒuːs ɪn ðə ˈbɑːtəl/"]]],
["Phủ định","There isn't / There aren't, thường kèm any.",[["There isn't any sugar.","/ðer ˈɪzənt ˈeni ˈʃʊɡər/"],["There aren't many people here.","/ðer ɑːrnt ˈmeni ˈpiːpəl hɪr/"]]],
["Câu hỏi","Is there…? / Are there…? / How many… are there?",[["Is there a bank near here?","/ɪz ðer ə bæŋk nɪr hɪr/"],["How many students are there in your class?","/haʊ ˈmeni ˈstuːdənts ɑːr ðer ɪn jʊr klæs/"]]]],
form:[
["Khẳng định","There is (There's) + N số ít · There are + N số nhiều","There's a cat on the roof.","/ðerz ə kæt ɑːn ðə ruːf/"],
["Phủ định","There isn't / aren't + (any) N","There aren't any chairs.","/ðer ɑːrnt ˈeni tʃerz/"],
["Nghi vấn","Is / Are there + N?","Are there any eggs?","/ɑːr ðer ˈeni eɡz/"]],
build:[
["Xác định danh từ ngay sau","Số ít hoặc không đếm được → is; số nhiều → are.",[],"There is a book and two pens.","/ðer ɪz ə bʊk ənd tuː penz/","Chia theo danh từ đầu tiên: a book → is"],
["Thêm nơi chốn ở cuối câu","",[],"There are many trees in the garden.","/ðer ɑːr ˈmeni triːz ɪn ðə ˈɡɑːrdən/"],
["Không dùng have để nói “có”","“Ở đây có một quán cà phê” = There is a café here, không phải “Here has a café”.",[],"There is a café here.","/ðer ɪz ə kæˈfeɪ hɪr/"]]},

cn:{ov:"Can và could là động từ khuyết thiếu, theo sau là động từ nguyên mẫu không to. Can diễn tả khả năng, xin phép, đề nghị; could là quá khứ của can hoặc cách nói lịch sự hơn. Câu mệnh lệnh dùng động từ nguyên mẫu đứng đầu câu.",key:"S + can/could + V · V …! · Don't + V …",
use:[
["Khả năng","",[["I can play the guitar.","/aɪ kæn pleɪ ðə ɡɪˈtɑːr/"],["She can't speak Japanese.","/ʃiː kænt spiːk ˌdʒæpəˈniːz/"]]],
["Khả năng trong quá khứ","Dùng could / couldn't.",[["I could swim when I was six.","/aɪ kʊd swɪm wen aɪ wʌz sɪks/"]]],
["Xin phép và đề nghị","Could lịch sự hơn can.",[["Can I sit here?","/kæn aɪ sɪt hɪr/"],["Could you help me, please?","/kʊd juː help miː, pliːz/"]]],
["Câu mệnh lệnh, chỉ dẫn","Động từ nguyên mẫu đứng đầu; phủ định dùng Don't; thêm please cho lịch sự.",[["Open your books, please.","/ˈoʊpən jʊr bʊks, pliːz/"],["Don't touch that!","/doʊnt tʌtʃ ðæt/"]]]],
form:[
["Khẳng định","S + can / could + V","He can cook.","/hiː kæn kʊk/"],
["Phủ định","S + cannot (can't) / could not (couldn't) + V","I couldn't sleep.","/aɪ ˈkʊdənt sliːp/"],
["Nghi vấn","Can / Could + S + V?","Can you hear me?","/kæn juː hɪr miː/"],
["Mệnh lệnh","V … · Don't + V … · Let's + V …","Let's go!","/lets ɡoʊ/"]],
build:[
["Can/could không đổi theo chủ ngữ","Không thêm -s: she can, he could.",[],"She can dance.","/ʃiː kæn dæns/"],
["Động từ sau can/could ở nguyên mẫu không to","Không nói can to go hay can goes.",[],"We can go now.","/wiː kæn ɡoʊ naʊ/"],
["Câu mệnh lệnh bỏ chủ ngữ","Bắt đầu thẳng bằng động từ.",[],"Be quiet, please.","/biː ˈkwaɪət, pliːz/"]]},

pa:{ov:"Thì quá khứ đơn diễn tả hành động đã xảy ra và kết thúc tại một thời điểm xác định trong quá khứ. Động từ có quy tắc thêm -ed; động từ bất quy tắc phải học thuộc.",key:"S + V2 / V-ed",
use:[
["Hành động đã kết thúc","",[["I visited my grandparents last weekend.","/aɪ ˈvɪzɪtɪd maɪ ˈɡrænperənts læst ˈwiːkend/"],["She bought a new bag yesterday.","/ʃiː bɔːt ə nuː bæɡ ˈjestərdeɪ/"]]],
["Chuỗi hành động nối tiếp","",[["He got up, had breakfast and left.","/hiː ɡɑːt ʌp, hæd ˈbrekfəst ənd left/"]]],
["Thói quen trong quá khứ","",[["We walked to school every day when we were kids.","/wiː wɔːkt tə skuːl ˈevri deɪ wen wiː wɜːr kɪdz/"]]],
["To be ở quá khứ","was (I / he / she / it), were (you / we / they).",[["It was very hot.","/ɪt wʌz ˈveri hɑːt/"],["They were at home.","/ðeɪ wɜːr æt hoʊm/"]]]],
form:[
["Khẳng định","S + V-ed / V2","They played tennis.","/ðeɪ pleɪd ˈtenɪs/"],
["Phủ định","S + didn't + V","I didn't go out.","/aɪ ˈdɪdənt ɡoʊ aʊt/"],
["Nghi vấn","Did + S + V?","Did you call him?","/dɪd juː kɔːl hɪm/"],
["Dấu hiệu","yesterday, last week, ago, in 2020","two days ago","/tuː deɪz əˈɡoʊ/"]],
build:[
["Động từ có quy tắc: thêm -ed","",["Thường: + -ed (work → worked)","Tận cùng e: + -d (live → lived)","Phụ âm + y: → -ied (study → studied)","Gấp đôi phụ âm cuối: stop → stopped"],"I studied all night.","/aɪ ˈstʌdid ɔːl naɪt/"],
["Động từ bất quy tắc: học thuộc","go → went, see → saw, have → had, eat → ate, take → took.",[],"We went to the beach.","/wiː went tə ðə biːtʃ/"],
["Đọc đuôi -ed đúng","",["/t/ sau âm vô thanh: walked, stopped","/d/ sau âm hữu thanh: played, lived","/ɪd/ sau t, d: wanted, needed"],"walked, played, wanted","/wɔːkt, pleɪd, ˈwɑːntɪd/"]]},

fu:{ov:"Will và be going to đều nói về tương lai nhưng khác cách dùng: will cho quyết định ngay lúc nói, lời hứa và dự đoán theo ý kiến; be going to cho kế hoạch đã định và dự đoán có căn cứ trước mắt.",key:"S + will + V · S + am/is/are + going to + V",
use:[
["Will: quyết định tức thời","",[["It's cold. I'll close the window.","/ɪts koʊld. aɪl kloʊz ðə ˈwɪndoʊ/"]]],
["Will: lời hứa, đề nghị, dự đoán theo ý kiến","",[["I will help you.","/aɪ wɪl help juː/"],["I think it will rain tomorrow.","/aɪ θɪŋk ɪt wɪl reɪn təˈmɑːroʊ/"]]],
["Going to: kế hoạch đã định","",[["We are going to visit Sa Pa next month.","/wiː ɑːr ˈɡoʊɪŋ tə ˈvɪzɪt sɑː ˈpɑː nekst mʌnθ/"]]],
["Going to: dự đoán có căn cứ","Có dấu hiệu rõ ràng ngay lúc nói.",[["Look at those clouds! It's going to rain.","/lʊk æt ðoʊz klaʊdz! ɪts ˈɡoʊɪŋ tə reɪn/"]]]],
form:[
["Will","S + will ('ll) + V · S + won't + V · Will + S + V?","She won't come.","/ʃiː woʊnt kʌm/"],
["Be going to","S + am/is/are + going to + V","I'm going to learn French.","/aɪm ˈɡoʊɪŋ tə lɜːrn frentʃ/"],
["Câu hỏi","Will + S + V? · Am/Is/Are + S + going to + V?","Are you going to buy it?","/ɑːr juː ˈɡoʊɪŋ tə baɪ ɪt/"]],
build:[
["Đã quyết định từ trước chưa?","Quyết định ngay lúc nói → will; đã lên kế hoạch → going to.",[],"I'm going to study tonight.","/aɪm ˈɡoʊɪŋ tə ˈstʌdi təˈnaɪt/"],
["Dự đoán dựa vào đâu?","Ý kiến, cảm nghĩ → will; bằng chứng trước mắt → going to.",[],"She's going to fall!","/ʃiːz ˈɡoʊɪŋ tə fɔːl/"],
["Động từ sau will và to ở nguyên mẫu","",[],"He will be here soon.","/hiː wɪl biː hɪr suːn/"]]},

cp:{ov:"So sánh hơn so sánh hai người hoặc vật; so sánh nhất chọn ra một trong nhóm từ ba trở lên. Cách tạo phụ thuộc vào độ dài của tính từ.",key:"adj-er / more adj + than · the adj-est / the most adj",
use:[
["So sánh hơn","",[["My brother is taller than me.","/maɪ ˈbrʌðər ɪz ˈtɔːlər ðæn miː/"],["This book is more interesting than that one.","/ðɪs bʊk ɪz mɔːr ˈɪntrəstɪŋ ðæn ðæt wʌn/"]]],
["So sánh nhất","Luôn có the; thường kèm in/of + nhóm.",[["She is the tallest in the class.","/ʃiː ɪz ðə ˈtɔːlɪst ɪn ðə klæs/"],["It is the most beautiful beach in Vietnam.","/ɪt ɪz ðə moʊst ˈbjuːtɪfəl biːtʃ ɪn ˌviːetˈnɑːm/"]]],
["So sánh bằng","as + adj + as.",[["He is as old as my father.","/hiː ɪz æz oʊld æz maɪ ˈfɑːðər/"]]],
["Tính từ bất quy tắc","",[["Your English is better than mine.","/jʊr ˈɪŋɡlɪʃ ɪz ˈbetər ðæn maɪn/"]]]],
form:[
["Tính từ ngắn (1 âm tiết)","adj-er than · the adj-est","cheap, cheaper, the cheapest","/tʃiːp, ˈtʃiːpər, ðə ˈtʃiːpɪst/"],
["Tận cùng -y","-ier · -iest","happy, happier, the happiest","/ˈhæpi, ˈhæpiər, ðə ˈhæpiɪst/"],
["Tính từ dài (2 âm tiết trở lên)","more adj than · the most adj","more expensive, the most expensive","/mɔːr ɪkˈspensɪv, ðə moʊst ɪkˈspensɪv/"],
["Bất quy tắc","good → better → best · bad → worse → worst · far → farther → farthest","the best day","/ðə best deɪ/"]],
build:[
["Đếm số âm tiết","1 âm tiết → -er/-est; 2 âm tiết tận cùng -y → -ier/-iest; còn lại → more/most.",[],"bigger, busier, more modern","/ˈbɪɡər, ˈbɪziər, mɔːr ˈmɑːdərn/"],
["Chú ý chính tả","Một nguyên âm + một phụ âm: gấp đôi (hot → hotter); tận cùng e: + r (large → larger).",[],"Today is hotter than yesterday.","/təˈdeɪ ɪz ˈhɑːtər ðæn ˈjestərdeɪ/"],
["Hai đối tượng → than; cả nhóm → the … in/of","",[],"Hanoi is the biggest city in the north.","/hæˈnɔɪ ɪz ðə ˈbɪɡɪst ˈsɪti ɪn ðə nɔːrθ/"]]},

pp:{ov:"Thì hiện tại hoàn thành nối quá khứ với hiện tại: hành động xảy ra trong quá khứ nhưng không nói rõ thời điểm, còn kết quả ở hiện tại, hoặc kéo dài đến bây giờ.",key:"S + have/has + V3",
use:[
["Trải nghiệm (không nói thời điểm)","",[["I have been to Japan.","/aɪ hæv bɪn tə dʒəˈpæn/"],["Have you ever eaten durian?","/hæv juː ˈevər ˈiːtən ˈdʊriən/"]]],
["Kéo dài đến hiện tại","Đi với for (khoảng thời gian) và since (mốc thời gian).",[["She has lived here for ten years.","/ʃiː hæz lɪvd hɪr fɔːr ten jɪrz/"],["I have known him since 2015.","/aɪ hæv noʊn hɪm sɪns ˌtwenti fɪfˈtiːn/"]]],
["Vừa mới xảy ra, còn kết quả","Với just, already, yet.",[["I have just finished my homework.","/aɪ hæv dʒʌst ˈfɪnɪʃt maɪ ˈhoʊmwɜːrk/"],["Has the bus left yet?","/hæz ðə bʌs left jet/"]]],
["Khác với quá khứ đơn","Có thời điểm cụ thể (yesterday, in 2020) thì dùng quá khứ đơn.",[["I have seen that film. I saw it last week.","/aɪ hæv siːn ðæt fɪlm. aɪ sɔː ɪt læst wiːk/"]]]],
form:[
["Khẳng định","I / You / We / They + have + V3 · He / She / It + has + V3","He has finished.","/hiː hæz ˈfɪnɪʃt/"],
["Phủ định","S + haven't / hasn't + V3","I haven't decided yet.","/aɪ ˈhævənt dɪˈsaɪdɪd jet/"],
["Nghi vấn","Have / Has + S + V3?","Have you met her?","/hæv juː met hɜːr/"],
["Dấu hiệu","just, already, yet, ever, never, for, since, so far","so far","/soʊ fɑːr/"]],
build:[
["Chọn have hay has","He/She/It và danh từ số ít → has.",[],"My sister has passed the exam.","/maɪ ˈsɪstər hæz pæst ði ɪɡˈzæm/"],
["Dùng quá khứ phân từ (V3)","Có quy tắc: + -ed. Bất quy tắc: go → gone, see → seen, eat → eaten, write → written.",[],"She has written three books.","/ʃiː hæz ˈrɪtən θriː bʊks/"],
["Chọn for hay since","for + khoảng thời gian (for two hours); since + mốc thời gian (since Monday).",[],"We have waited for two hours.","/wiː hæv ˈweɪtɪd fɔːr tuː ˈaʊərz/"]]},

c1:{ov:"Câu điều kiện loại 1 nói về một điều kiện có thể xảy ra ở hiện tại hoặc tương lai và kết quả có khả năng xảy ra theo.",key:"If + S + V (hiện tại đơn), S + will + V",
use:[
["Điều kiện thực tế ở tương lai","",[["If it rains, we will stay at home.","/ɪf ɪt reɪnz, wiː wɪl steɪ æt hoʊm/"],["If you hurry, you will catch the bus.","/ɪf juː ˈhɜːri, juː wɪl kætʃ ðə bʌs/"]]],
["Cảnh báo, lời khuyên","",[["If you touch it, you will burn yourself.","/ɪf juː tʌtʃ ɪt, juː wɪl bɜːrn jʊrˈself/"]]],
["Lời hứa, đề nghị","",[["If you help me, I will buy you lunch.","/ɪf juː help miː, aɪ wɪl baɪ juː lʌntʃ/"]]],
["Unless = if … not","",[["Unless you study, you won't pass.","/ənˈles juː ˈstʌdi, juː woʊnt pæs/"]]]],
form:[
["Mệnh đề if","If + S + V hiện tại đơn","If she calls,","/ɪf ʃiː kɔːlz/"],
["Mệnh đề chính","S + will / can / may + V","I will tell you.","/aɪ wɪl tel juː/"],
["Đảo vị trí","S + will + V + if + S + V (không dấu phẩy)","I will call you if I have time.","/aɪ wɪl kɔːl juː ɪf aɪ hæv taɪm/"]],
build:[
["Mệnh đề if dùng hiện tại đơn","Không dùng will trong mệnh đề if.",[],"If it is sunny tomorrow, we will go out.","/ɪf ɪt ɪz ˈsʌni təˈmɑːroʊ, wiː wɪl ɡoʊ aʊt/"],
["Mệnh đề chính dùng will + V","",[],"She will be happy if you come.","/ʃiː wɪl biː ˈhæpi ɪf juː kʌm/"],
["Đặt dấu phẩy đúng chỗ","Mệnh đề if đứng đầu → có dấu phẩy; đứng sau → không.",[],"If I see him, I'll say hello.","/ɪf aɪ siː hɪm, aɪl seɪ həˈloʊ/"]]},

pv:{ov:"Câu bị động dùng khi muốn nhấn mạnh đối tượng chịu tác động, hoặc khi không biết, không cần nói ai làm. Tân ngữ của câu chủ động trở thành chủ ngữ.",key:"S + be + V3 (+ by O)",
use:[
["Không biết hoặc không cần nói ai làm","",[["My bike was stolen.","/maɪ baɪk wʌz ˈstoʊlən/"],["English is spoken in many countries.","/ˈɪŋɡlɪʃ ɪz ˈspoʊkən ɪn ˈmeni ˈkʌntriz/"]]],
["Nhấn mạnh đối tượng","",[["This house was built in 1990.","/ðɪs haʊs wʌz bɪlt ɪn ˌnaɪnˈtiːn ˈnaɪnti/"]]],
["Nói người thực hiện bằng by","",[["Romeo and Juliet was written by Shakespeare.","/ˈroʊmioʊ ənd ˈdʒuːliət wʌz ˈrɪtən baɪ ˈʃeɪkspɪr/"]]],
["Thông báo, quy trình","",[["The results will be announced tomorrow.","/ðə rɪˈzʌlts wɪl biː əˈnaʊnst təˈmɑːroʊ/"]]]],
form:[
["Hiện tại đơn","am / is / are + V3","Rice is grown here.","/raɪs ɪz ɡroʊn hɪr/"],
["Quá khứ đơn","was / were + V3","The letters were sent.","/ðə ˈletərz wɜːr sent/"],
["Tương lai","will be + V3","It will be finished soon.","/ɪt wɪl biː ˈfɪnɪʃt suːn/"],
["Động từ khuyết thiếu","can / must + be + V3","It can be done.","/ɪt kæn biː dʌn/"]],
build:[
["Lấy tân ngữ làm chủ ngữ mới","Câu chủ động: They clean the room. Tân ngữ the room lên đầu câu.",[],"They clean the room.","/ðeɪ kliːn ðə ruːm/"],
["Chia be theo thì của câu gốc, thêm V3","clean ở hiện tại đơn → is cleaned.",[],"The room is cleaned every day.","/ðə ruːm ɪz kliːnd ˈevri deɪ/"],
["Thêm by + người làm nếu cần","Bỏ by them, by people, by someone vì không cần thiết.",[],"The room is cleaned by Lan.","/ðə ruːm ɪz kliːnd baɪ lɑːn/"]]}
};

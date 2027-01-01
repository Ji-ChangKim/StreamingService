import { PROFILE_CONTENT_TRANSLATIONS } from './profileContentTranslations';
import { registerPortalTranslations } from './portalTranslations';
// 서비스 문구만 번역하며 활동명·자기소개 같은 이용자 입력은 원문으로 유지한다.
// 이 파일을 불러오면 일본어·영어 사전이 등록된다. 서버는 항상, 화면은 해당 언어를 고를 때만 불러온다.
const rows = String.raw`
한국 시간|||韓国時間|||Korean time
일본 시간|||日本時間|||Japan time
미국 서부 시간|||米国西部時間|||US Pacific time
미국 동부 시간|||米国東部時間|||US Eastern time
{0} 기준|||{0}基準|||In {0}
{0} 일정 저장|||{0}の予定を保存|||Save {0}'s schedule
선택한 조건의 일정이 없어요.|||選択した条件に一致する予定はありません。|||No schedules match the selected filters.
{0} · 데뷔 {1}명|||{0} · デビュー {1}人|||{0} · {1} debuts
{0} 관심 저장|||{0}をお気に入りに追加|||Save {0}
{0} 관심 해제|||{0}をお気に入りから削除|||Unsave {0}
{0} 데뷔|||{0}デビュー|||{0} debut
{0}월 데뷔|||{0}月デビュー|||Debut month: {0}
{0}의 새로운 이야기를 알고 있나요?|||{0}の新しい情報をご存じですか？|||Know something new about {0}?
{0}의 이야기를 알려주세요|||{0}の情報を教えてください|||Share information about {0}
{0}의 프로필|||{0}のプロフィール|||About {0}
{0}회|||{0}回|||{0} streams
가장 먼저 응원을 남겨보세요.|||最初の応援メッセージを送りましょう。|||Be the first to leave a message.
검색어나 플랫폼을 바꿔서 찾아보세요.|||検索語やプラットフォームを変えてみてください。|||Try another search or platform.
공식 X, YouTube, 치지직, SOOP, 네이버 카페의 게시물|||公式X、YouTube、CHZZK、SOOP、NAVERカフェの投稿|||Posts on official X, YouTube, CHZZK, SOOP or NAVER Cafe channels
공식 그룹|||公式グループ|||Official group
공식 데뷔 공지|||公式デビュー告知|||Official debut announcement
공식 프로필|||公式プロフィール|||Official profile
공식 소개를 함께 채워주세요.|||公式の紹介情報を一緒に集めましょう。|||Help add an official introduction.
공식 소식|||公式のお知らせ|||Official news
공식 출처 URL|||公式情報のURL|||Official source URL
공식 출처로 확인된 정보가 아직 없어요.|||公式情報で確認できる内容はまだありません。|||No information verified from official sources yet.
공식 출처를 확인하고 담아요.|||公式情報を確認して掲載します。|||We check official sources before publishing.
공식 출처에서 확인할 수 있는 정보만 함께 담아요.|||公式情報で確認できる内容のみ掲載します。|||Share information that can be verified from official sources.
공식 팬카페|||公式ファンカフェ|||Official fan cafe
공유할 주소를 복사했어요.|||共有用のURLをコピーしました。|||Link copied for sharing.
관심 목록에서 데뷔 일정을 다시 볼 수 있어요.|||お気に入りからデビュー予定を確認できます。|||Find the debut schedule again in your saved list.
관심 목록을 저장하지 못했어요.|||お気に入りを保存できませんでした。|||Could not save your favorites.
내용을 확인할 수 있는 공식 채널의 게시물 주소를 입력해 주세요.|||内容を確認できる公式チャンネルの投稿URLを入力してください。|||Enter an official channel post URL that supports this information.
다음 첫 만남을 기다리고 있어요|||次の出会いを待っています|||Waiting for the next first hello
당신의 다음 이야기를 만나보세요|||次の物語に出会おう|||Discover your next story
당신의 첫 무대를 응원해요!|||初めてのステージを応援しています！|||Cheering for your first stage!
더 많은 이야기 만나기|||もっと出会う|||Discover more
데뷔 +{0}일|||デビューから{0}日|||{0} days since debut
데뷔 일정 미정|||デビュー日未定|||Debut date to be announced
데뷔 일정 저장|||デビュー予定を保存|||Save debut schedule
데뷔 일정을 기다리고 있어요|||デビュー予定を待っています|||Waiting for the debut schedule
도감 메뉴|||図鑑メニュー|||Profile sections
도감 보러가기|||図鑑を見る|||View profile
미공개|||未公開|||Not disclosed
방송 · 활동 기록|||配信・活動記録|||Streams & activities
방송 기록을 불러오는 중이에요.|||配信記録を読み込んでいます。|||Loading stream history.
방송 기록을 불러오지 못했어요.|||配信記録を読み込めませんでした。|||Could not load stream history.
방송 보기|||配信を見る|||Watch stream
방송 스타일 · 정기 일정|||配信スタイル・定期予定|||Streaming style & schedule
방송 활동|||配信活動|||Streaming activity
버튜버 검색|||VTuberを検索|||Search VTubers
버튜버 도감|||VTuber図鑑|||VTuber directory
버튜버 도감 둘러보기|||VTuber図鑑を探す|||Explore VTuber profiles
새로운 발견|||新しい出会い|||New discovery
새로운 소식이 찾아오면 이곳에서 만나요.|||新しいお知らせが届いたらここに掲載します。|||New announcements will appear here.
새로운 순간부터|||新しい瞬間から|||Newest moments first
새로운 영상이 올라오면 이곳에서 만나요.|||新しい動画が公開されたらここに掲載します。|||New videos will appear here when published.
새로운 이야기가 시작되는 날|||新しい物語が始まる日|||The day a new story begins
새로운 취향을 발견하는 곳|||新しい好みに出会う場所|||Find your next favorite
설레는 첫 방송, 함께 기다려요.|||楽しみな初配信を一緒に待ちましょう。|||Look forward to their first stream together.
세계관 · 캐릭터 이야기|||世界観・キャラクターの物語|||World & character
수정할 항목|||修正する項目|||Field to update
시청자|||視聴者|||Viewers
아직 공개된 데뷔 일정이 없어요.|||公開されたデビュー予定はまだありません。|||No public debut schedules yet.
아직 알려진 이야기가 없어요.|||公開されている情報はまだありません。|||No information shared yet.
알고 있는 정보 제보하기|||情報を提供する|||Contribute information
오늘 데뷔|||本日デビュー|||Debuting today
응원 남기기|||応援を送る|||Leave a message
응원 메시지|||応援メッセージ|||Support message
응원 메시지는 확인 후 공개해요.|||応援メッセージは確認後に公開します。|||Messages are published after review.
응원 메시지를 불러오는 중이에요.|||応援メッセージを読み込んでいます。|||Loading messages.
응원 메시지를 불러오지 못했어요.|||応援メッセージを読み込めませんでした。|||Could not load messages.
응원 방명록|||応援メッセージ帳|||Support messages
응원이 접수됐어요.|||応援を受け付けました。|||Your message has been received.
의상 · 유행어 · 팬 문화|||衣装・名言・ファン文化|||Outfits, phrases & fan culture
이달의 첫 만남|||今月の出会い|||This month's first hellos
이런 콘텐츠를 만나요|||こんなコンテンツに出会える|||What to expect
이야기를 불러오는 중이에요.|||情報を読み込んでいます。|||Loading profiles.
자료를 불러오지 못했어요.|||情報を読み込めませんでした。|||Could not load the information.
저장한 이야기|||お気に入りの物語|||Saved profiles
전체 버튜버|||すべてのVTuber|||All VTubers
접수 내용 확인|||受付内容を確認|||View submission
정보 제보 및 수정하기|||情報の提供・修正|||Contribute or correct information
정보 제보하기|||情報を送る|||Submit information
제보가 접수됐어요|||情報を受け付けました|||Your contribution has been received
조금 더 알아가기|||もう少し知る|||Get to know them
조회된 방송의 콘텐츠|||取得した配信のコンテンツ|||Categories in the returned streams
주소를 복사하지 못했어요.|||URLをコピーできませんでした。|||Could not copy the link.
지금까지의 발자취|||これまでの歩み|||Milestones
지금은 영상을 불러오지 못했어요.|||現在動画を読み込めません。|||Videos are unavailable right now.
지금은 클립을 불러오지 못했어요.|||現在クリップを読み込めません。|||Clips are unavailable right now.
채널의 최근 영상|||チャンネルの最新動画|||Recent channel videos
첫 만남까지, 조금만 기다려요|||初めての出会いまで、もう少し|||Counting down to the first hello
첫 만남을 놓치지 않도록|||初めての出会いを逃さないために|||Catch the first hello
첫 만남을 미리 만나보세요|||初めての出会いをひと足先に|||A preview of the first hello
첫 무대를 함께 응원해요|||初めてのステージを一緒に応援しよう|||Cheer for their first stage
첫 방송, 이야기의 시작|||初配信、物語の始まり|||First stream, the story begins
첫 인사를 앞둔 {0}에게 따뜻한 한마디를 남겨주세요.|||初配信を控えた{0}に温かい言葉を送りましょう。|||Leave a kind message for {0} ahead of their debut.
첫 인사부터 오래 함께할 순간까지, 버튜버의 이야기를 한곳에.|||最初の挨拶から長く一緒に過ごす時間まで、VTuberの物語をひとつの場所に。|||From the first hello to lasting memories, their stories in one place.
최근 30일 · 최대 30개 방송|||過去30日・最大30配信|||Last 30 days · up to 30 streams
추가하거나 수정할 내용|||追加・修正する内容|||Information to add or correct
출처를 검토한 뒤 도감에 반영해요.|||出典を確認してから図鑑に反映します。|||We review the source before updating the profile.
출처를 확인한 뒤 도감에 반영해요.|||出典を確認してから図鑑に反映します。|||We check the source before updating the profile.
탐색 조건|||絞り込み条件|||Browse filters
티저 · 데뷔 영상|||ティザー・デビュー動画|||Teasers & debut videos
팬과 함께 쓰는 이야기|||ファンと紡ぐ物語|||Stories with fans
필수|||必須|||Required
한 페이지씩,|||1ページずつ、|||One page at a time,
함께 만드는 도감|||みんなで作る図鑑|||A directory built together
함께 채우는 이야기|||一緒に紡ぐ物語|||Stories we build together
함께하는 방송|||一緒に楽しむ配信|||Streams to share
항목을 선택해 주세요|||項目を選んでください|||Choose a field
확인된 방송 기록이 아직 없어요.|||確認できる配信記録はまだありません。|||No recorded streams available yet.
확인한 내용을 적어 주세요.|||確認できた内容を記入してください。|||Describe the information you verified.
활동명 · 데뷔 기록 · 공식 프로필|||活動名・デビュー記録・公式プロフィール|||Names, debuts & official profiles
활동명, 공식 그룹, 종족으로 찾아보세요|||活動名、公式グループ、種族で検索|||Search by name, official group or species
공개할 응원 메시지의 내용을 직접 확인했습니다.|||公開する応援メッセージの内容を確認しました。|||I have reviewed the message for publication.
접수 유형|||受付の種類|||Submission type
도감 정보 제보|||図鑑情報の提供|||Profile contribution
응원 공개|||応援を公開|||Publish message
검토 완료|||確認完了|||Complete review
최신 클립|||最新クリップ|||Latest clips
채널 영상을 불러오는 중이에요.|||チャンネルの動画を読み込み中です。|||Loading channel videos.
영상을 불러오지 못했어요. 채널에서 확인해 주세요.|||動画を読み込めませんでした。チャンネルでご確認ください。|||Unable to load videos. Please check the channel.
영상은 공식 채널에서 확인해 주세요.|||動画は公式チャンネルでご確認ください。|||Watch videos on the official channel.
아직 공개된 클립이 없어요.|||公開されているクリップはまだありません。|||No public clips yet.
아직 공개된 영상이 없어요.|||公開されている動画はまだありません。|||No public videos yet.
상세 프로필|||詳細プロフィール|||Detailed profile
공개된 캐릭터 정보만 입력해 주세요. 모르는 항목은 비워 두세요.|||公開されているキャラクター情報のみ入力してください。不明な項目は空欄にしてください。|||Enter public character information only. Leave unknown fields blank.
상세 프로필 정보를 확인해 주세요.|||詳細プロフィール情報を確認してください。|||Check the detailed profile information.
상세 프로필의 입력 형식과 길이를 확인해 주세요.|||詳細プロフィールの入力形式と長さを確認してください。|||Check the format and length of the profile fields.
MBTI를 확인해 주세요.|||MBTIを確認してください。|||Check the MBTI type.
생일|||誕生日|||Birthday
별자리|||星座|||Zodiac sign
신장|||身長|||Height
혈액형|||血液型|||Blood type
주요 콘텐츠 소개|||主なコンテンツの紹介|||Content introduction
방송 스타일|||配信スタイル|||Streaming style
상세 정보를 불러오지 못했어요.|||詳細情報を読み込めませんでした。|||Unable to load profile details.
상세 정보를 불러오는 중이에요|||詳細情報を読み込み中です|||Loading profile details
시청자 {0}명|||視聴者 {0}人|||{0} viewers
최근 방송 확인|||最近の配信確認|||Recently observed live
생방송 보러가기|||ライブ配信を見る|||Watch live
현재 방송 중이 아니에요.|||現在配信していません。|||Currently offline.
방송 상태를 확인하지 못했어요. 채널에서 확인해 주세요.|||配信状況を確認できませんでした。チャンネルをご確認ください。|||Could not check live status. Please visit the channel.
추천 영상|||おすすめ動画|||Recommended videos
활동 기록 & 타임라인|||活動記録＆タイムライン|||Activity & timeline
대표 영상 & 방송 콘텐츠|||代表動画＆配信コンテンツ|||Featured videos & broadcasts
대표 영상|||代表動画|||Featured video
인기 클립|||人気クリップ|||Popular clips
활동 소개 및 매력 포인트|||活動紹介＆魅力|||Activities & highlights
등록된 영상이 없어요|||登録された動画はありません|||No videos added yet
새로운 영상이 등록되면 이곳에서 볼 수 있어요.|||新しい動画が登録されるとここに表示されます。|||New videos will appear here when added.
아직 등록된 클립이 없어요|||クリップはまだ登録されていません|||No clips added yet
기억하고 싶은 방송의 한 장면|||覚えておきたい配信のワンシーン|||Memorable moments from streams
함께 모아갈 순간들|||一緒に集めていく思い出|||Moments to collect together
새로운 클립을 기다리고 있어요|||新しいクリップを待っています|||Waiting for new clips
{0}의 방송 채널|||{0}の配信チャンネル|||{0}'s streaming channel
방송 소식과 다시보기를 채널에서 만나보세요.|||配信のお知らせやアーカイブをチャンネルでご覧ください。|||Visit the channel for updates and replays.
방송 스타일 & 일정|||配信スタイル＆スケジュール|||Streaming style & schedule
팬과 함께하는 이야기|||ファンと紡ぐストーリー|||Stories with fans
아직 등록된 콘텐츠 소개가 없어요.|||コンテンツの紹介はまだ登録されていません。|||No content introduction has been added yet.
아직 등록된 정기 방송 일정이 없어요.|||定期配信の予定はまだ登録されていません。|||No regular streaming schedule has been added yet.
새로운 이야기를 기다리고 있어요.|||新しいストーリーを待っています。|||Waiting for new stories.
새로운 소식이 등록되면 이곳에서 볼 수 있어요.|||新しいお知らせが登録されるとここに表示されます。|||New updates will appear here when added.
일러스트|||イラスト|||Illustration
리깅|||モデリング|||Rigging
종족|||種族|||Species
생일 / 별자리|||誕生日／星座|||Birthday / zodiac
신장 / 혈액형|||身長／血液型|||Height / blood type
팬덤명|||ファンネーム|||Fandom name
오시마크|||ファンマーク|||Fan mark
팬아트 태그|||ファンアートタグ|||Fan art tag
미등록|||未登録|||Not added
프로필 메뉴|||プロフィールメニュー|||Profile menu
프로필 정보|||プロフィール情報|||Profile information
프로필|||プロフィール|||Profile
영상|||動画|||Videos
정보|||情報|||Information
팀|||チーム|||Team
방송 일정|||配信スケジュール|||Stream schedule
{0} 소개|||{0}の紹介|||About {0}
아직 등록된 소개가 없어요.|||紹介はまだ登録されていません。|||No introduction has been added yet.
함께 채우는 프로필|||みんなでつくるプロフィール|||Help complete this profile
{0}의 새로운 소식이나 수정할 정보를 알려주세요.|||{0}の新しいお知らせや修正したい情報を教えてください。|||Share news or corrections about {0}.
등록|||登録|||Submit
표시 시간대: {0} · {1}명|||表示タイムゾーン: {0}・{1}人|||Time zone: {0} · {1} creators
접수일: {0}|||受付日: {0}|||Submitted: {0}
지원하는 방송 채널: {0}|||対応チャンネル: {0}|||Supported channel: {0}
{0}월 등록 일정|||{0}月の登録日程|||Schedules in month {0}
이번 달 {0}|||今月の{0}|||{0} this month
방송 채널 정보를 불러오고 소개와 일정을 확인해 주세요.|||チャンネル情報を取得して、紹介と予定を確認してください。|||Load your channel, then review your introduction and schedule.
데뷔 날짜 미정|||デビュー日未定|||Debut date undecided
선택한 조건에 맞는 데뷔 예정자가 없어요.|||選択した条件に合うデビュー予定者はいません。|||No upcoming debuts match your filters.
플랫폼과 방송 콘텐츠, 소개를 살펴보고 마음에 드는 버튜버를 찾아보세요.|||プラットフォームや配信内容、紹介を見て、気になるVTuberを見つけましょう。|||Explore platforms, content and profiles to find VTubers you like.
방송 채널 소개 확인|||配信チャンネルの紹介を確認|||Review your channel profile
채널 정보를 불러왔어요|||チャンネル情報を読み込みました|||Channel details loaded
불러온 소개글을 확인해 주세요.|||読み込んだ紹介文を確認してください。|||Review the imported introduction.
방송 채널을 확인해 주세요|||配信チャンネルを確認してください|||Check your streaming channel
방송 소개|||配信の紹介|||Stream introduction
활동명과 소개도 함께 불러와요.|||活動名と紹介文も一緒に読み込みます。|||Your name and introduction are loaded too.
불러온 문구를 확인하고 나의 소개로 다듬어 주세요.|||読み込んだ文章を確認して、自分の紹介文に整えてください。|||Review the imported text and make it your own.
표시는 꼭 입력해 주세요.|||印の項目は必須です。|||marks a required field.
방송 통계를 불러오지 못했어요|||配信統計を読み込めませんでした|||Unable to load streaming statistics
주요 콘텐츠와 방송 언어, 데뷔 일정을 살펴보세요. 관심 있는 버튜버는 하트로 저장할 수 있어요.|||主なコンテンツ、配信言語、デビュー日程を確認しましょう。気になるVTuberはハートで保存できます。|||Explore content, streaming languages and debut schedules. Save creators you like with the heart button.
방송 채널과 데뷔 일정을 등록하세요. 날짜와 시간이 미정인 일정도 신청할 수 있으며, 운영자 검토 후 공개됩니다.|||配信チャンネルとデビュー日程を登録してください。日時が未定でも申請でき、運営の審査後に公開されます。|||Submit your channel and debut schedule, even if the date or time is undecided. Submissions are published after review.
활동명, 방송 채널과 나의 소개를 등록하세요. 데뷔 일정 없이도 소개를 신청할 수 있습니다.|||活動名、配信チャンネル、自己紹介を登録してください。デビュー日程がなくても紹介を申請できます。|||Submit your name, channel and profile. You can register a profile without a debut schedule.
일정 변경, 소개 수정·삭제, 권리 침해와 부적절한 콘텐츠를 관련 페이지 주소와 함께 알려주세요.|||日程変更、紹介の修正・削除、権利侵害、不適切なコンテンツを対象ページのURLとともにお知らせください。|||Send us schedule changes, profile corrections or removal requests, rights issues and content reports with the page URL.
VDébut의 등록·문의 정보, 브라우저 저장과 Google Analytics 이용에 관한 개인정보 안내입니다.|||VDébutの登録・お問い合わせ情報、ブラウザー保存、Google Analytics利用に関する個人情報の案内です。|||Privacy information about VDébut submissions, inquiries, browser storage and Google Analytics.
VDébut의 서비스 이용, 소개 등록과 공개 기준, 정보 정정에 관한 안내입니다.|||VDébutの利用、紹介の登録・公開基準、情報訂正に関する案内です。|||Guidance on using VDébut, registering and publishing profiles, and correcting information.
이 브라우저에 저장한 관심 버튜버의 소개를 다시 살펴보세요.|||このブラウザーに保存したお気に入りのVTuber紹介を再び見てみましょう。|||Revisit the VTuber profiles saved in this browser.
다른 버튜버의 소개와 데뷔 일정을 살펴보세요.|||他のVTuberの紹介とデビュー日程をご覧ください。|||Explore other VTuber profiles and debut schedules.
접수 번호와 비공개 확인 키로 문의 처리 상태를 확인하세요.|||受付番号と非公開確認キーでお問い合わせの対応状況を確認してください。|||Check your inquiry status with the receipt number and private access key.
등록 신청과 문의 내용을 확인하고 검토합니다.|||登録申請とお問い合わせ内容を確認・審査します。|||Review registration requests and inquiries.
잠시 후 다시 시도해 주세요. 문제가 계속되면 문의 화면으로 알려주세요.|||しばらくしてから再試行してください。解決しない場合はお問い合わせからお知らせください。|||Try again shortly. If the issue continues, let us know through the contact page.
소개 카드의 하트를 눌러 관심 목록을 만들어 보세요. 공개 중인 소개만 이곳에서 볼 수 있어요.|||紹介カードのハートを押してお気に入りを作りましょう。ここには公開中の紹介のみ表示されます。|||Build your favorites by tapping the heart on a profile card. Only currently public profiles appear here.
공개된 버튜버 소개가 아직 없어요|||公開されているVTuber紹介はまだありません|||No VTuber profiles are public yet
데뷔 캘린더나 이용 가이드를 먼저 살펴보세요.|||まずデビューカレンダーや利用ガイドをご覧ください。|||Explore the debut calendar or user guide first.
주소를 확인하거나 공개된 다른 소개를 살펴보세요.|||URLを確認するか、公開中の他の紹介をご覧ください。|||Check the address or explore other public profiles.
치지직·SOOP·YouTube·Twitch의 데뷔 일정과 소개를 살펴보세요. 관심 있는 버튜버를 저장하고, 첫 방송 일정을 내 캘린더에 담을 수 있어요.|||CHZZK・SOOP・YouTube・Twitchのデビュー日程と紹介をチェック。気になるVTuberを保存し、初配信を自分のカレンダーに追加できます。|||Explore debut schedules and profiles on CHZZK, SOOP, YouTube and Twitch. Save creators you like and add their first streams to your calendar.
첫 방송을 찾고 저장하는 방법부터 나의 소개와 데뷔 공지를 준비하는 방법까지 안내합니다.|||初配信を探して保存する方法から、自己紹介とデビュー告知の準備までご案内します。|||Learn how to find and save first streams, write your profile and prepare a debut announcement.
월 등록 일정|||月の登録日程||| month: listed schedules
이번 주 등록 일정|||今週の登録日程|||Listed this week
건|||件||| schedules
등록 일정|||登録日程|||listed schedules
이번 주 등록된 데뷔 소식|||今週登録されているデビュー情報|||This week's listed debuts
이번 주 등록 일정 {0}건을 날짜순으로 살펴보세요.|||今週の登録日程{0}件を日付順にチェックしましょう。|||Explore {0} listed schedules this week in date order.
{0}건|||{0}件|||{0} schedules
공지가 바뀔 수 있으니 소개의 데뷔 공지도 함께 확인해 주세요.|||告知は変更される場合があります。紹介ページのデビュー告知も確認してください。|||Announcements may change. Check the debut announcement linked from the profile too.
이번 주에 등록된 데뷔 일정이 없어요. 달력에서 다른 주를 살펴보세요.|||今週の登録日程はありません。カレンダーで別の週を見てみましょう。|||No debut schedules are listed for this week. Explore another week in the calendar.
첫 방송을 만나고 준비하는 방법|||初配信を見つけ、準備する方法|||Find and prepare for a first stream
자세히 읽기|||詳しく読む|||Read more
VDébut 이용 가이드|||VDébut利用ガイド|||VDébut user guide
가이드 목차|||ガイド目次|||Guide contents
잘못된 소개나 변경된 일정을 발견하면 관련 페이지와 공식 출처를 알려주세요.|||紹介の誤りや日程変更に気づいたら、対象ページと公式の出典をお知らせください。|||If you find incorrect profile details or a changed schedule, send us the page and an official source.
서비스 소개|||サービス紹介|||About the service
데뷔 일정과 방송 소개로 버튜버와 팬의 첫 만남을 연결합니다.|||デビュー日程と配信紹介で、VTuberとファンの最初の出会いをつなぎます。|||Connecting VTubers and fans through debut schedules and stream profiles.
일정 저장, 시간대 확인, 소개 작성과 변경 안내를 살펴보세요.|||日程の保存、タイムゾーンの確認、紹介文の作成と変更方法をご覧ください。|||Learn how to save schedules, check time zones, write profiles and request changes.
어떤 방송을 하나요?|||どんな配信をするの？|||What do they stream?
주요 콘텐츠|||主なコンテンツ|||Main content
소개와 일정 확인하기|||紹介と日程を確認する|||Check profile and schedule details
소개 검토일|||紹介の審査日|||Profile review date
데뷔 공지 원문 보기|||デビュー告知の原文を見る|||Read the debut announcement
공지가 바뀌면 저장한 캘린더 일정도 직접 수정해 주세요.|||告知が変更されたら、保存したカレンダーの日程も手動で修正してください。|||If the announcement changes, manually update the event saved in your calendar.
일정 저장 방법|||日程の保存方法|||How to save a schedule
치지직·SOOP에서 기록된 콘텐츠별 방송 시간과 활동 시간대를 살펴보세요.|||CHZZK・SOOPで記録されたコンテンツ別の配信時間と活動時間帯をご覧ください。|||Explore recorded streaming time by content and activity hours on CHZZK and SOOP.
선택한 기간과 조건에 맞는 방송 기록이 없어요.|||選択した期間と条件に一致する配信記録はありません。|||No broadcast records match the selected dates and filters.
다른 기간을 선택하거나 카테고리 조건을 넓혀 보세요.|||別の期間を選ぶか、カテゴリーの条件を広げてみてください。|||Try another date range or a broader category filter.
이 기간에 방송 {0}회, 방송일 {1}일이 기록되어 있어요.|||この期間には配信{0}回、配信日数{1}日が記録されています。|||This period has {0} recorded broadcasts across {1} days.
이어진 기록으로 합산한 방송 시간은 {0}입니다.|||連続する記録を合算した配信時間は{0}です。|||Streaming time summed from consecutive records is {0}.
방송 통계 읽는 법|||配信統計の読み方|||How to read streaming statistics
관심 저장과 일정 저장 활용하기|||お気に入りと日程保存を使う|||Save favorites and schedules
마음에 드는 소개 카드의 하트를 누르면 관심 목록에서 다시 찾을 수 있어요. 관심 목록은 사용한 브라우저에 저장되므로 다른 기기나 브라우저에서는 별도로 저장해 주세요.|||気になる紹介カードのハートを押すと、お気に入りから再び見つけられます。お気に入りは使用中のブラウザーに保存されるため、別の端末やブラウザーでは改めて保存してください。|||Tap the heart on a profile card to find it again in favorites. Favorites are saved in your current browser, so save them separately on other devices or browsers.
날짜와 시간이 정해진 일정은 내 캘린더에 저장할 수 있어요. 내려받은 일정 파일을 사용하는 캘린더에서 열고, 알림은 해당 캘린더의 설정에서 확인해 주세요.|||日時が確定した日程は自分のカレンダーに保存できます。ダウンロードした日程ファイルをお使いのカレンダーで開き、通知はそのカレンダーの設定で確認してください。|||You can save schedules with confirmed dates and times to your calendar. Open the downloaded event file in your calendar and check its notification settings.
저장한 일정은 자동 구독이 아닙니다. 데뷔 공지가 바뀌면 개인 캘린더의 날짜와 시간도 직접 수정해 주세요.|||保存した日程は自動更新されません。デビュー告知が変更されたら、自分のカレンダーの日時も手動で修正してください。|||Saved events do not update automatically. If the debut announcement changes, manually update the date and time in your calendar.
해외 데뷔 일정의 시간 확인하기|||海外デビュー日程の時刻を確認する|||Check international debut times
달력의 일정 표시 시간대를 선택하면 확정된 일정이 해당 지역 시각으로 표시됩니다. 자정 전후의 방송은 지역에 따라 날짜가 달라질 수 있어요.|||カレンダーの表示タイムゾーンを選ぶと、確定した日程がその地域の時刻で表示されます。深夜前後の配信は地域によって日付が変わる場合があります。|||Choose a display time zone in the calendar to see confirmed schedules in local time. Streams near midnight may fall on different dates across regions.
시간 미정 일정은 공지된 날짜와 원래 시간대를 함께 확인해 주세요. 날짜 미정 일정은 예정 월로 안내하며 임의의 날짜나 시간을 정하지 않습니다.|||時刻未定の日程は、告知された日付と元のタイムゾーンを併せて確認してください。日付未定の場合は予定月を表示し、仮の日付や時刻は設定しません。|||For time-undecided schedules, check the announced date and original time zone together. Date-undecided schedules show the planned month without assigning a placeholder date or time.
날짜와 시간이 확정된 소개 상세의 일정은 한국 시간(KST) 기준입니다. 방송 직전에는 연결된 데뷔 공지에서 날짜와 시간을 다시 확인해 주세요.|||紹介詳細の日時が確定した日程は韓国時間（KST）基準です。配信直前にはリンク先のデビュー告知で日時を再確認してください。|||Confirmed schedules on profile detail pages use Korean Standard Time (KST). Before the stream, double-check the date and time in the linked announcement.
팬에게 전달할 방송 소개 작성하기|||ファンに伝わる配信紹介を書く|||Write a stream profile for fans
활동명과 방송 채널을 먼저 확인하고, 주로 할 콘텐츠와 방송 언어를 적어 보세요. 처음 찾아온 팬이 어떤 방송인지 이해할 수 있는 정보가 좋습니다.|||活動名と配信チャンネルをまず確認し、主なコンテンツと配信言語を書いてみましょう。初めて訪れたファンがどんな配信か理解できる情報が役立ちます。|||Check your name and channel first, then describe your main content and streaming languages. Help first-time visitors understand what your streams offer.
게임 이름이나 노래 장르처럼 실제 계획을 구체적으로 적고, 첫 방송에서 무엇을 소개할 예정인지 덧붙여 주세요. 아직 정해지지 않은 계획은 확정된 것처럼 쓰지 않아도 됩니다.|||ゲーム名や歌のジャンルなど実際の予定を具体的に書き、初配信で何を紹介する予定かを添えてください。未定の計画を確定したように書く必要はありません。|||Describe actual plans, such as game titles or music genres, and what you plan to introduce in your first stream. You do not need to present undecided plans as confirmed.
한 줄 소개에는 가장 전하고 싶은 특징을, 소개글에는 콘텐츠와 첫 방송 계획을 담아 주세요. 프로필과 영상은 사용 권한이 있는 자료로 준비합니다.|||一言紹介には最も伝えたい特徴を、紹介文にはコンテンツと初配信の予定を書いてください。プロフィールや動画には利用権限のある素材を用意しましょう。|||Use the headline for your key feature and the full introduction for your content and first-stream plans. Prepare profile images and videos you have permission to use.
데뷔 공지에 담을 정보와 변경 안내|||デビュー告知に必要な情報と変更案内|||Prepare and update a debut announcement
데뷔 공지에는 활동명, 날짜, 시간, 기준 시간대와 방송 채널 주소를 함께 적어 주세요. 팬 제보라면 날짜와 시간을 확인할 수 있는 공식 공지 주소를 남겨 주세요.|||デビュー告知には活動名、日付、時刻、基準タイムゾーン、配信チャンネルURLを併記してください。ファンからの情報提供では日時を確認できる公式告知のURLを添えてください。|||Include your name, date, time, time zone and channel URL in the debut announcement. Fan submissions should link to an official announcement that confirms the date and time.
날짜나 시간이 미정이면 등록 화면에서 미정 상태를 선택하세요. 확정되지 않은 시간을 임시로 넣으면 팬이 잘못된 일정을 저장할 수 있어요.|||日時が未定なら登録画面で未定を選んでください。未確定の時刻を仮入力すると、ファンが誤った日程を保存するおそれがあります。|||Select the undecided option when a date or time is unknown. Entering a placeholder time could cause fans to save an incorrect event.
일정이 바뀌면 공식 공지를 수정하고 VDébut 문의 화면에 소개 주소, 변경 내용과 공지 출처를 남겨 주세요. 개인 캘린더에 저장한 팬도 수정할 수 있도록 변경된 날짜와 시간을 분명하게 알립니다.|||日程が変わったら公式告知を更新し、VDébutのお問い合わせに紹介ページURL、変更内容、告知の出典を送ってください。自分のカレンダーに保存したファンも修正できるよう、新しい日時を明確に伝えましょう。|||When a schedule changes, update the official announcement and send VDébut the profile URL, changes and announcement source through the contact page. Clearly share the new date and time so fans can update saved events.
방송 통계로 나의 계획 검토하기|||配信統計で自分の計画を見直す|||Review your plans with streaming statistics
조회 기간과 플랫폼을 먼저 선택하고, 관심 있는 콘텐츠의 방송 횟수와 방송 시간을 함께 살펴보세요. 같은 기간과 조건으로 비교하면 차이를 읽기 쉽습니다.|||まず期間とプラットフォームを選び、気になるコンテンツの配信回数と配信時間を併せて確認してください。同じ期間と条件で比較すると違いが読み取りやすくなります。|||Choose the date range and platform first, then compare broadcast counts and streaming time for content you are interested in. Use the same dates and filters for clearer comparisons.
방송 활동은 해당 시간에 방송한 채널을, 방송 시작은 방송이 시작된 시각을 살펴보는 항목입니다. 시간대 칸을 선택하면 연결된 방송 이력을 확인할 수 있어요.|||配信活動ではその時間に配信したチャンネルを、配信開始では開始時刻を確認します。時間帯のセルを選ぶと関連する配信履歴が見られます。|||Broadcast activity shows channels streaming at that time, while broadcast starts looks at start times. Select a time slot to see related broadcast history.
채널이 적었던 시간만 고르기보다 내가 꾸준히 방송할 수 있는 시간과 콘텐츠 준비 계획을 함께 검토해 보세요.|||チャンネルが少なかった時間だけで選ばず、自分が継続して配信できる時間とコンテンツの準備計画も併せて考えてみましょう。|||Consider when you can stream consistently and prepare your content, alongside the number of channels active at different times.
방송 통계 살펴보기|||配信統計を見る|||Explore streaming statistics
기간과 플랫폼부터 확인하세요|||まず期間とプラットフォームを確認|||Check dates and platform first
방송 통계는 치지직·SOOP에서 수집된 기록을 조회 조건에 맞춰 보여줍니다. 날짜와 시간대는 한국 시간(KST) 기준이며, 버튜버 소개 목록과 집계 대상이 다를 수 있어요.|||配信統計はCHZZK・SOOPで収集した記録を検索条件に合わせて表示します。日時は韓国時間（KST）基準で、VTuber紹介一覧とは集計対象が異なる場合があります。|||Statistics show records collected from CHZZK and SOOP for your filters. Dates and times use KST, and the channels counted may differ from the VTuber directory.
방송 활동과 방송 시작을 비교하세요|||配信活動と配信開始を比較|||Compare activity and starts
전체 통계의 방송 활동은 시간대별 평균 방송 채널 수, 개인 통계는 기록된 시점의 방송 활동 비율입니다. 방송 시작은 시작 시각이 확인된 방송의 횟수예요. 칸을 선택해 관련 이력을 살펴보세요.|||全体統計の配信活動は時間帯別の平均配信チャンネル数、個人統計は記録時点の配信活動率です。配信開始は開始時刻を確認できた配信の回数です。セルを選んで関連履歴を確認してください。|||Overall activity is the average number of broadcasting channels by time slot; individual activity is the proportion of recorded moments spent streaming. Starts counts broadcasts with known start times. Select a cell to view related history.
방송 시간과 기록 범위를 함께 읽으세요|||配信時間と記録範囲を併せて読む|||Read streaming time with record coverage
방송 시간은 이어서 확인된 활동 구간을 합산합니다. 한 방송이 여러 콘텐츠를 진행하면 카테고리별 방송 횟수를 더한 값이 전체 방송 횟수와 다를 수 있어요.|||配信時間は連続して確認できた活動区間を合算します。一つの配信で複数のコンテンツを扱うと、カテゴリー別の配信回数の合計が全体の配信回数と異なる場合があります。|||Streaming time sums consecutive recorded activity intervals. If one broadcast covers multiple categories, category broadcast counts may add up to more than the overall broadcast count.
기록 없음과 0은 다릅니다|||記録なしと0は異なります|||No record and zero differ
방송 활동의 0은 확인한 구간에 방송 중인 채널이 없었다는 뜻입니다. 방송 시작의 0은 확인된 시작 기록이 없다는 뜻이에요. 기록 없음은 비교할 기록이 없는 칸입니다. 오늘 남은 시간과 기록 누락 여부도 함께 확인해 주세요.|||配信活動の0は確認した区間に配信中のチャンネルがなかったことを示します。配信開始の0は確認できた開始記録がないことを示します。記録なしは比較する記録がないセルです。今日の残り時間や記録の欠落も併せて確認してください。|||Zero activity means no channels were streaming within the recorded coverage. Zero starts means no confirmed start records. No record means the cell has no records to compare. Consider the remaining hours today and any missing records too.
정보 수정·콘텐츠 신고|||情報修正・コンテンツ報告|||Corrections & content reports
해당 페이지 주소와 확인이 필요한 내용을 남겨 주세요. 일정 변경, 소개 수정·삭제, 권리 침해와 부적절한 콘텐츠 신고를 접수할 수 있습니다.|||対象ページのURLと確認が必要な内容をお知らせください。日程変更、紹介の修正・削除、権利侵害、不適切なコンテンツの報告を受け付けます。|||Include the page URL and what needs checking. You can request schedule or profile changes and report rights violations or inappropriate content.
부적절한 콘텐츠 신고|||不適切なコンテンツの報告|||Report inappropriate content
이미지·소개글 권리 침해|||画像・紹介文の権利侵害|||Image or profile rights violation
사칭·채널 정보 오류|||なりすまし・チャンネル情報の誤り|||Impersonation or incorrect channel details
문제가 있는 부분과 확인 가능한 출처를 적어 주세요. 신고에 필요하지 않은 개인정보는 입력하지 마세요.|||問題の箇所と確認できる出典を記入してください。報告に不要な個人情報は入力しないでください。|||Describe the issue and provide a verifiable source. Do not include personal information unrelated to the report.
콘텐츠 검토·공개 관리|||コンテンツ審査・公開管理|||Content review & publication
활동명·소속·일정의 출처와 소개·이미지·영상의 내용 및 사용 권한을 직접 확인했습니다.|||活動名・所属・日程の出典と、紹介・画像・動画の内容および利用権限を直接確認しました。|||I checked sources for the name, affiliation and schedule, and reviewed the profile, images, videos and usage permissions.
콘텐츠 검토·문의 접수|||コンテンツ審査・お問い合わせ|||Content review & inquiries
활동명·소속·일정의 공식 출처와 소개·이미지·영상의 내용 및 사용 권한을 확인한 뒤 공개하세요. 미검토 자료는 공개되지 않습니다.|||公式情報と紹介・画像・動画の内容および利用権限を確認してから公開してください。未審査の資料は公開されません。|||Check official sources, profile text, images, videos and usage permissions before publishing. Unreviewed profiles are not public.
공개 중|||公開中|||Published
검토·보류|||審査・保留|||Review or hold
공개 상태|||公開状態|||Publication status
공개 보류|||公開保留|||Hold publication
검토 후 공개|||審査後に公開|||Publish after review
활동명 또는 소개에 재검토가 필요한 표현이 있습니다. 공식 출처와 내용을 확인해 주세요.|||活動名または紹介に再確認が必要な表現があります。公式情報と内容を確認してください。|||The name or introduction needs further review. Check official sources and the content.
영상 제목이나 홍보 문구 대신 실제 활동명을 입력해 주세요.|||動画タイトルや宣伝文ではなく、実際の活動名を入力してください。|||Enter the actual creator name, rather than a video title or promotional text.
주로 하는 콘텐츠, 방송 언어, 팬에게 소개하고 싶은 특징을 적어 주세요.|||主なコンテンツ、配信言語、ファンに伝えたい特徴を記入してください。|||Describe your main content, streaming language and what fans should know about your streams.
등록 전에 확인해 주세요|||登録前にご確認ください|||Before submitting
허위 정보, 사칭, 권리 침해 자료, 성적으로 노골적이거나 자극적인 자료, 타인을 비하하거나 괴롭히는 내용은 공개하지 않습니다.|||虚偽情報、なりすまし、権利侵害、性的に露骨・刺激的な資料、差別や嫌がらせの内容は公開しません。|||We do not publish false information, impersonation, rights violations, sexually explicit or suggestive material, or degrading or harassing content.
팬 제보에는 확인 가능한 공식 출처를 함께 남겨 주세요.|||ファンからの情報提供には確認できる公式の出典を添えてください。|||Fan submissions should include a verifiable official source.
메인 캘린더로 돌아가기|||メインカレンダーに戻る|||Back to the debut calendar
VDébut은 데뷔 일정과 소개 공개, 문의 처리 및 서비스 이용 현황 분석에 필요한 정보를 사용합니다.|||VDébutは日程・紹介の公開、お問い合わせ対応、利用状況分析に必要な情報を使用します。|||VDébut uses information needed to publish schedules and profiles, handle inquiries and understand site usage.
등록·문의 정보|||登録・お問い合わせ情報|||Submission and inquiry information
활동명, 소개, 방송 채널, 일정과 등록한 이미지는 소개 공개에 사용됩니다. 문의에 입력한 이메일과 내용은 문의 처리에 사용되며 공개 소개에 표시하지 않습니다.|||活動名、紹介、配信チャンネル、日程、登録画像は紹介の公開に使用します。お問い合わせのメールと内容は対応に使用し、公開紹介には表示しません。|||Creator names, introductions, channels, schedules and submitted images are used in public profiles. Inquiry emails and messages are used to handle inquiries and are not shown in public profiles.
브라우저 저장 정보|||ブラウザ保存情報|||Information stored in your browser
언어와 일정 표시 설정, 관심 목록, 문의 답변 조회용 확인 키는 사용한 브라우저에 저장됩니다. 브라우저 설정에서 저장 정보를 삭제할 수 있습니다.|||言語・日程表示設定、お気に入り、回答確認キーは使用したブラウザに保存します。ブラウザ設定で削除できます。|||Language and calendar settings, favorites and inquiry access keys are stored in your browser. You can remove them in your browser settings.
접속 정보|||接続情報|||Connection information
서비스 요청 처리와 과도한 접수 제한을 위해 접속 정보를 처리합니다. 문의 확인 키와 접수 제한에 사용하는 접속 주소는 해시로 저장합니다.|||リクエスト処理と過剰な送信の制限のため接続情報を処理します。確認キーと送信制限に使う接続アドレスはハッシュで保存します。|||Connection information is processed to handle requests and limit excessive submissions. Inquiry access keys and connection addresses used for submission limits are stored as hashes.
Google Analytics|||Google Analytics|||Google Analytics
운영 사이트에는 Google Analytics 방문 분석 태그가 포함되어 있습니다. Google은 이용 현황 분석을 위해 쿠키, IP 주소, 기기 및 브라우저 정보 등을 처리할 수 있습니다.|||運用サイトにはGoogle Analyticsタグが含まれています。Googleは利用状況分析のためCookie、IPアドレス、端末・ブラウザ情報などを処理する場合があります。|||The production site includes Google Analytics tags. Google may process cookies, IP addresses and device or browser information to analyze usage.
Google의 파트너 사이트 데이터 사용 안내|||Googleのパートナーサイトにおけるデータ利用|||How Google uses data from partner sites
광고 서비스|||広告サービス|||Advertising services
VDébut은 서비스 운영을 위해 Google AdSense 등 제3자 광고 서비스를 이용해 광고를 게재할 수 있습니다.|||VDébutはサービス運営のため、Google AdSenseなどの第三者広告サービスを利用して広告を掲載する場合があります。|||VDébut may display ads through third-party advertising services such as Google AdSense to support the service.
Google을 포함한 제3자 광고 사업자는 쿠키를 사용해 이용자의 이 사이트 및 다른 웹사이트 방문 기록을 바탕으로 광고를 제공할 수 있습니다. Google은 광고 쿠키를 사용해 이용자에게 이 사이트와 다른 사이트 방문 정보를 바탕으로 한 광고를 표시할 수 있습니다.|||Googleを含む第三者配信事業者は、Cookieを使用して、このサイトや他のウェブサイトへの過去のアクセス情報に基づいて広告を配信することがあります。Googleは広告Cookieを使用して、このサイトや他のサイトへのアクセス情報に基づく広告を表示することがあります。|||Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it to serve ads based on your visits to this site and other sites.
Google 광고 설정에서 맞춤 광고를 사용 중지할 수 있으며, aboutads.info에서 제3자 광고 사업자의 맞춤 광고 쿠키 사용을 거부할 수 있습니다.|||Googleの広告設定でパーソナライズ広告を無効にできます。また、aboutads.infoで第三者配信事業者によるパーソナライズ広告用Cookieの使用を無効にできます。|||You can opt out of personalized advertising in Google Ads Settings, and opt out of third-party vendors' use of cookies for personalized advertising at aboutads.info.
Google 광고 설정|||Googleの広告設定|||Google Ads Settings
운영 주체 및 개인정보 보호책임자|||運営者および個人情報保護責任者|||Operator and privacy officer
VDébut은 사업자 등록이 없는 개인이 운영하는 독립 서비스입니다.|||VDébutは事業者登録のない個人が運営する独立したサービスです。|||VDébut is an independent service run by an individual without a registered business.
개인정보 보호책임자: VDébut 운영자 (이메일 ru_0120@naver.com). 개인정보 관련 문의·열람·정정·삭제 요청은 이 이메일 또는 문의 화면으로 접수하며, 확인 후 지체 없이 처리합니다.|||個人情報保護責任者：VDébut運営者（メール ru_0120@naver.com）。個人情報に関するお問い合わせ・閲覧・訂正・削除のご依頼は、このメールまたはお問い合わせ画面で受け付け、確認後速やかに対応します。|||Privacy officer: VDébut operator (email ru_0120@naver.com). Privacy inquiries and requests for access, correction or deletion are accepted at this email or through the Contact page and handled promptly after review.
시행일|||施行日|||Effective date
이 개인정보처리방침은 2026년 11월 12일부터 시행합니다. 내용이 바뀌면 이 페이지에 변경 내용과 새 시행일을 안내합니다.|||本プライバシーポリシーは2026年11月12日から施行します。内容を変更する場合は、このページで変更内容と新しい施行日をお知らせします。|||This privacy policy is effective as of November 12, 2026. If it changes, we will post the changes and the new effective date on this page.
공개된 버튜버 소개 {0}명|||公開中のVTuber紹介 {0}人|||{0} published VTuber profiles
Google의 광고 쿠키 사용 안내|||Googleによる広告Cookieの使用について|||How Google uses advertising cookies
제3자 맞춤 광고 거부(aboutads.info)|||第三者パーソナライズ広告の無効化（aboutads.info）|||Opt out of third-party personalized ads (aboutads.info)
정보 열람·정정·삭제 문의|||情報の閲覧・訂正・削除|||Access, correction and deletion requests
정보의 열람·정정·삭제 요청은 문의 화면 또는 아래 이메일로 접수할 수 있습니다.|||情報の閲覧・訂正・削除はお問い合わせ画面または下記メールでご連絡ください。|||Request access, corrections or deletion through Contact or the email below.
서비스 이용 목적|||サービスの目的|||Purpose of the service
VDébut은 버튜버의 데뷔 일정, 소개와 방송 활동 정보를 제공하는 독립 서비스입니다. 서비스 운영을 위해 광고가 표시될 수 있습니다.|||VDébutはVTuberのデビュー日程、紹介、配信活動情報を提供する独立サービスです。運営のため広告を表示する場合があります。|||VDébut is an independent service offering VTuber debut schedules, profiles and streaming activity information. Ads may be displayed to support the service.
등록 콘텐츠의 공개 기준|||登録コンテンツの公開基準|||Publication standards
등록 신청은 운영자 검토 후 공개됩니다. 허위 정보, 사칭, 권리 침해 또는 공개 기준에 맞지 않는 콘텐츠는 보완 요청, 공개 보류 또는 삭제할 수 있습니다.|||登録申請は運営の審査後に公開します。虚偽、なりすまし、権利侵害や基準に適合しない内容は修正依頼、公開保留、削除の対象です。|||Submissions are published after review. False information, impersonation, rights violations or content outside our standards may require revision, be held or removed.
소개·이미지·영상과 외부 링크도 검토 대상입니다. 팬 제보에는 확인 가능한 공식 출처를 함께 남겨 주세요.|||紹介、画像、動画、外部リンクも審査します。ファンからの情報には公式の出典を添えてください。|||Introductions, images, videos and external links are reviewed. Fan submissions should include a verifiable official source.
이미지·소개글과 브랜드|||画像・紹介文・ブランド|||Images, profile text and brands
등록하는 이미지·소개글·영상에는 필요한 사용 권한이 있어야 합니다. 크리에이터의 저작물과 각 플랫폼의 상표는 해당 권리자에게 귀속됩니다.|||登録する画像・紹介文・動画には必要な利用権限が必要です。著作物と商標は各権利者に帰属します。|||You must have the necessary permissions for submitted images, text and videos. Creator works and platform trademarks belong to their respective rights holders.
정보나 이미지의 정정·삭제, 사칭과 부적절한 콘텐츠 신고는 문의 화면 또는 ru_0120@naver.com으로 접수합니다. 운영자가 요청 내용과 권리를 확인한 뒤 처리합니다.|||情報・画像の訂正や削除、なりすまし、不適切な内容はお問い合わせ画面またはru_0120@naver.comで受け付け、内容と権利を確認して対応します。|||Request corrections or deletion, or report impersonation and inappropriate content through Contact or ru_0120@naver.com. The team checks the request and relevant rights before acting.
방송 일정 변경|||配信日程の変更|||Schedule changes
방송 일정은 변경·연기·취소될 수 있습니다. 최신 일정은 크리에이터의 공지를 함께 확인해 주세요. 저장한 일정은 변경된 공지와 대조해 수정해 주세요.|||配信日程は変更・延期・中止になる場合があります。最新の告知を確認し、保存した予定も更新してください。|||Schedules may change, be postponed or canceled. Check the creator's latest announcement and update any saved calendar events accordingly.
문의하기|||お問い合わせ|||Contact Us
서비스|||サービス|||Service
서비스 소개 & 이용 가이드|||サービス紹介＆利用ガイド|||About & Guide
아직 만나지 못한 버튜버와 팬을 연결하는 VDébut의 소개와 이용 안내입니다.|||まだ見ぬVTuberとファンをつなぐVDébutの紹介と利用案内です。|||Introduction and guide to VDébut, connecting fans with new VTubers.
누가 데뷔하는지, 어떤 방송을 하는지.|||誰がデビューするのか、どんな配信をするのか。|||Who is debuting, and what kind of streams they do.
첫 만남까지 {0}일 {1}시간|||初配信まで{0}日{1}時間|||{0} days {1} hours until we meet
첫 만남까지 {0}시간 {1}분|||初配信まで{0}時間{1}分|||{0} hours {1} minutes until we meet
첫 만남까지 {0}분|||初配信まで{0}分|||{0} minutes until we meet
데뷔 일정 등록 없음|||デビュー日程は未登録|||No debut schedule listed
한국 시간 (Asia/Seoul) 기준|||韓国時間（Asia/Seoul）基準|||Korean time (Asia/Seoul)
확정된 시각은 한국 시간 (Asia/Seoul) 기준|||確定した時刻は韓国時間（Asia/Seoul）基準|||Confirmed times are shown in Korean time (Asia/Seoul)
예정된 데뷔 시각이 지났어요. 채널에서 소식을 확인해 보세요.|||デビュー予定時刻を過ぎました。チャンネルで最新情報をご確認ください。|||The scheduled debut time has passed. Check the channel for updates.
정확한 날짜가 정해지면 다시 만나요.|||日付が決まったら、またお会いしましょう。|||Come back when the exact date is announced.
데뷔 공지 보기|||デビューのお知らせを見る|||View debut announcement
첫 방송 다시보기|||初配信アーカイブ|||Debut replay
영상으로 먼저 만나요|||動画でひと足先に会いましょう|||Meet me in a video
YouTube에서 보기|||YouTubeで見る|||Watch on YouTube
대표 영상 재생|||紹介動画を再生|||Play featured video
함께 데뷔하는 팀을 소개하는 공통 영상이에요.|||一緒にデビューするチームの紹介動画です。|||This video introduces the team debuting together.
영상이 재생되지 않으면 YouTube에서 확인해 주세요.|||再生できない場合はYouTubeでご覧ください。|||If the video does not play, watch it on YouTube.
방송과 소식을 만나는 곳|||配信とお知らせはこちら|||Streams and updates
채널 모아보기|||チャンネル一覧|||All channels
채널|||チャンネル|||Channels
채널 바로가기|||チャンネルへ|||Visit channel
X / SNS|||X / SNS|||X / social
다른 버튜버|||ほかのVTuber|||More VTubers
{0}의 버튜버들도 만나보세요!|||{0}のVTuberにも会ってみよう！|||Meet more VTubers on {0}!
{0} 멤버|||{0}のメンバー|||{0} members
멤버|||メンバー|||Members
데뷔 방송|||デビュー配信|||Debut broadcast
데뷔 방송 영상 주소|||デビュー配信動画のURL|||Debut broadcast video URL
방송 후 업로드한 YouTube 영상을 PV와 별도로 추가할 수 있어요.|||配信後にアップロードしたYouTube動画をPVとは別に追加できます。|||Add your uploaded debut broadcast separately from your PV.
데뷔 방송은 YouTube 영상 주소로 입력해 주세요.|||デビュー配信にはYouTube動画のURLを入力してください。|||Enter a YouTube video URL for the debut broadcast.
{0} 재생|||{0}を再生|||Play {0}
영상 재생|||動画を再生|||Play video
대표 방송 채널|||メイン配信チャンネル|||Main streaming channel
영상 채널|||動画チャンネル|||Video channel
새 소식|||最新情報|||Latest updates
함께 데뷔해요|||一緒にデビューします|||Debuting together
데뷔 순서|||デビュー順|||Debut order
지금 보고 있어요|||表示中|||You are here
개인 페이지 미리보기|||プロフィールページのプレビュー|||Preview profile page
나만의 소개 꾸미기|||自分らしい紹介にしよう|||Make your profile yours
선택 입력|||任意入力|||Optional
한 줄 소개|||ひとこと紹介|||Short introduction
나의 방송을 한 문장으로 소개해 주세요.|||あなたの配信を一文で紹介してください。|||Describe your streams in one sentence.
개인 배너 이미지 주소|||バナー画像のURL|||Personal banner image URL
공식 홈페이지|||公式サイト|||Official website
공식 카페|||公式ファンコミュニティ|||Official fan community
SNS 계정과 데뷔 공지 주소를 각각 입력해 주세요.|||SNSアカウントとデビュー告知のURLを別々に入力してください。|||Enter your social account and debut announcement separately.
추가 방송·영상 채널|||追加の配信・動画チャンネル|||Additional streaming and video channels
YouTube 등 다른 채널을 최대 4개까지 연결할 수 있어요.|||YouTubeなど、ほかのチャンネルを4つまで追加できます。|||Connect up to 4 more channels, including YouTube.
추가 채널 삭제|||追加チャンネルを削除|||Remove additional channel
채널 추가|||チャンネルを追加|||Add channel
대표 영상 주소|||紹介動画のURL|||Featured video URL
자기소개·티저·다시보기 등 YouTube 영상 한 개|||自己紹介・ティザー・アーカイブなどのYouTube動画を1つ|||One YouTube introduction, teaser, replay, or other video
영상 종류|||動画の種類|||Video type
영상 제목|||動画タイトル|||Video title
팬들에게 보여줄 영상 제목|||ファンに表示する動画タイトル|||Video title for your fans
자기소개|||自己紹介|||Self introduction
데뷔 티저|||デビューティザー|||Debut teaser
팀 공통 PV|||チーム共通PV|||Team PV
커버곡|||カバー曲|||Cover song
{0} 커버곡|||{0} カバー曲|||{0} Cover Songs
{0} 대표 영상|||{0} 代表動画|||{0} Featured Videos
방송 하이라이트|||配信ハイライト|||Stream highlights
함께 데뷔하는 팀·기수|||一緒にデビューするチーム・期|||Debut team or generation
공식 공지로 확인한 멤버에게만 같은 그룹 식별자를 지정해 주세요.|||公式告知で確認したメンバーにのみ同じグループIDを設定してください。|||Assign the same group ID only to members confirmed in an official announcement.
데뷔 그룹 이름|||デビューグループ名|||Debut group name
데뷔 그룹 식별자|||デビューグループID|||Debut group ID
SNS 주소는 HTTPS 주소로 입력해 주세요.|||SNSのURLはHTTPSで入力してください。|||Enter an HTTPS social account URL.
추가 링크와 이미지 주소는 HTTPS 주소로 입력해 주세요.|||追加リンクと画像のURLはHTTPSで入力してください。|||Enter HTTPS URLs for additional links and images.
추가 방송 채널은 최대 4개까지 등록할 수 있어요.|||追加チャンネルは4つまで登録できます。|||You can add up to 4 channels.
추가 채널의 플랫폼과 채널 주소를 확인해 주세요.|||追加チャンネルのプラットフォームとURLを確認してください。|||Check the platform and URL of the additional channel.
대표 영상은 YouTube 영상 주소로 입력해 주세요.|||紹介動画にはYouTube動画のURLを入力してください。|||Enter a YouTube video URL for the featured video.
대표 영상의 종류를 선택해 주세요.|||紹介動画の種類を選んでください。|||Select the featured video type.
데뷔 그룹 이름과 영문·숫자 식별자를 함께 입력해 주세요.|||グループ名と英数字のIDを両方入力してください。|||Enter both the debut group name and its alphanumeric ID.
신청자 구분|||申請者区分|||Submitted by
신청자 구분을 선택해 주세요.|||申請者区分を選んでください。|||Select who is submitting.
본인 직접 신청|||本人による申請|||Creator
소속사·대리 신청|||所属事務所・代理申請|||Agency or representative
팬 제보|||ファンからの情報提供|||Fan submission
활동 국가|||活動国|||Country
일정 기준 시간대|||日程のタイムゾーン|||Schedule timezone
선택한 시간대의 현지 시각으로 입력해 주세요.|||選択したタイムゾーンの現地時刻で入力してください。|||Enter the local time in the selected timezone.
데뷔 시간|||デビュー時刻|||Debut time
채널 소개를 입력해 주세요.|||チャンネル紹介を入力してください。|||Enter a channel introduction.
국가와 시간대를 확인해 주세요.|||国とタイムゾーンを確認してください。|||Check the country and timezone.
영상 주소 대신 방송 채널 주소를 입력해 주세요.|||動画ではなく配信チャンネルのURLを入力してください。|||Enter a channel URL instead of a video URL.
이미 등록된 채널입니다. 정보 변경은 문의로 알려주세요.|||登録済みのチャンネルです。変更はお問い合わせからお知らせください。|||This channel is already listed. Send corrections through Contact.
이미 검토 중인 채널입니다. 정보 변경은 문의로 알려주세요.|||審査中のチャンネルです。変更はお問い合わせからお知らせください。|||This channel is already under review. Send corrections through Contact.
공개 정보 수정|||公開情報の編集|||Edit published information
등록·문의 검토로|||登録・お問い合わせ審査へ|||Back to submissions
수정하기|||編集|||Edit
이름이나 채널 주소로 검색해 주세요.|||名前またはチャンネルURLで検索してください。|||Search by name or channel URL.
공개 정보를 수정했습니다.|||公開情報を更新しました。|||Published information updated.
일정 상태|||日程の状態|||Schedule status
확정|||確定|||Confirmed
변경 사유|||変更理由|||Reason for change
저장 중…|||保存中…|||Saving…
공개 정보 저장|||公開情報を保存|||Save published information
변경 이력|||変更履歴|||Change history
아직 변경 이력이 없습니다.|||変更履歴はまだありません。|||No changes recorded yet.
변경 전 내용 불러오기|||変更前の内容を読み込む|||Load previous information
이전 내용 복구: {0}|||以前の内容を復元: {0}|||Restore previous information: {0}
변경 사유를 입력해 주세요.|||変更理由を入力してください。|||Enter a reason for the change.
다른 운영자가 수정했습니다. 목록을 새로고침해 주세요.|||他の運営者が更新しました。一覧を再読み込みしてください。|||Another administrator updated this profile. Refresh the list.
활동명과 일정 정보를 확인해 주세요.|||活動名と日程を確認してください。|||Check the name and schedule.
기존 방송 채널 주소를 유지해 주세요.|||現在の配信チャンネルURLを維持してください。|||Keep the existing channel URL.
신청 정보를 새로 확인해 주세요.|||申請情報をもう一度確認してください。|||Check the submission information again.
신청 내용이 변경됐습니다. 다시 신청해 주세요.|||申請内容が変更されています。再度申請してください。|||The submission changed. Submit it again.
이미 공개된 채널입니다. 기존 소개를 확인해 주세요.|||公開済みのチャンネルです。既存の紹介を確認してください。|||This channel is already published. Check its existing profile.
데뷔 일정|||デビュー日程|||Debut schedule
한국|||韓国|||Korea
일본|||日本|||Japan
미국|||米国|||United States
한국 (KST)|||韓国 (KST)|||Korea (KST)
일본 (JST)|||日本 (JST)|||Japan (JST)
미국 서부 (LA)|||米国西部 (LA)|||US West (LA)
미국 동부 (뉴욕)|||米国東部 (ニューヨーク)|||US East (New York)
이전 달|||前の月|||Previous month
이전 주|||前の週|||Previous week
조회 월|||表示する月|||Displayed month
다음 달|||次の月|||Next month
다음 주|||次の週|||Next week
오늘|||今日|||Today
전체 일정 저장|||全日程を保存|||Save all events
불러오는 중|||読み込み中|||Loading
확인 필요|||確認が必要です|||Check required
{0}명의 데뷔 일정|||{0}名のデビュー日程|||{0} debut schedules
달력 보기|||カレンダー表示|||Calendar view
월간|||月|||Month
주간|||週|||Week
방송 플랫폼|||配信プラットフォーム|||Streaming platform
전체|||すべて|||All
선택한 월의 데뷔자 이름 검색|||選択した月のデビュー者を検索|||Search debut names in this month
데뷔자 이름 검색|||デビュー者の名前を検索|||Search debut names
활동 국가|||活動国|||Country
전체 국가|||すべての国|||All countries
일정 표시 시간대|||日程の表示タイムゾーン|||Display timezone
데뷔 일정을 불러오는 중이에요|||デビュー日程を読み込んでいます|||Loading debut schedules
일정을 불러오지 못했어요|||日程を読み込めませんでした|||Could not load schedules
다시 시도|||再試行|||Retry
{0}{1} · 데뷔 {2}명 · 전체 일정 보기|||{0}{1} · {2}名のデビュー · 全日程を表示|||{0}{1} · {2} debuts · View all events
 오늘||| 今日||| Today
{0}명|||{0}名|||{0} people
미정|||未定|||TBD
명 더 보기|||名を表示||| more
날짜를 선택하면 소개와 방송 채널을 확인할 수 있어요.|||日付を選ぶと紹介と配信チャンネルを確認できます。|||Select a date to see profiles and streaming channels.
조건 초기화|||条件をリセット|||Reset filters
선택한 조건의 데뷔 일정이 없어요.|||選択した条件のデビュー日程はありません。|||No debut schedules match these filters.
다음|||次の|||Next
달|||月|||month
주|||週|||week
확인|||確認|||View
전체 보기|||すべて表示|||View all
선택한 날짜의 일정이 없어요. 다른 날짜도 살펴보세요.|||選択した日の日程はありません。別の日もご覧ください。|||No schedules for this date. Try another date.
어떤 버튜버인지 궁금하다면|||どんなVTuberか知りたいなら|||Get to know the VTuber
이달 데뷔자|||今月のデビュー|||This month's debuts
다가오는 데뷔|||これからのデビュー|||Upcoming debuts
버튜버 둘러보기|||VTuberを探す|||Browse VTubers
접기|||閉じる|||Collapse
예정자 {0}명 모두 보기|||予定者{0}名をすべて表示|||View all {0} upcoming debuts
선택한 월·조건의 예정자가 없어요.|||選択した月・条件の予定者はいません。|||No upcoming debuts match this month and filters.
다음 달 살펴보기|||次の月を見る|||Explore next month
만남을 준비하고 있어요|||出会いを準備しています|||Getting ready to meet you
날짜를 기다리는 데뷔|||日付が未定のデビュー|||Debuts awaiting a date
명|||名||| people
{0} 데뷔 일정|||{0}のデビュー日程|||Debut schedule for {0}
표시 시간대|||表示タイムゾーン|||Display timezone
등록된 일정이 없어요|||登録された日程はありません|||No schedules registered
이 날짜의 첫 데뷔 소식을 알려주세요.|||この日の最初のデビューをお知らせください。|||Share the first debut for this date.
이 날짜에 데뷔 등록하기|||この日にデビューを登録|||Register a debut on this date
방송 채널에서 소개를 만나보세요.|||配信チャンネルで紹介をご覧ください。|||Find out more on the streaming channel.
소개 보기|||紹介を見る|||View profile
방송 채널|||配信チャンネル|||Streaming channel
일정 저장|||日程を保存|||Save event
다시 만나고 싶은 버튜버|||また会いたいVTuber|||VTubers you want to meet again
내 취향의 새로운 만남|||好みに合う新しい出会い|||Discover someone you'll enjoy
관심 버튜버|||お気に入りのVTuber|||Favorite VTubers
내 소개 등록|||自分の紹介を登録|||Register my profile
버튜버 이름·소개 검색|||VTuberの名前・紹介を検索|||Search VTuber names and profiles
이름, 소개, 콘텐츠로 검색|||名前・紹介・コンテンツで検索|||Search names, profiles and content
전체 플랫폼|||すべてのプラットフォーム|||All platforms
주요 콘텐츠|||主なコンテンツ|||Main content
전체 콘텐츠|||すべてのコンテンツ|||All content
방송 언어|||配信言語|||Stream language
전체 방송 언어|||すべての配信言語|||All stream languages
버튜버 소개를 불러오는 중이에요|||VTuberの紹介を読み込んでいます|||Loading VTuber profiles
소개를 불러오지 못했어요|||紹介を読み込めませんでした|||Could not load profiles
명의 버튜버|||名のVTuber||| VTubers
이름순|||名前順|||By name
더 보기|||もっと見る|||Show more
마음에 드는 버튜버를 저장해 보세요|||お気に入りのVTuberを保存しましょう|||Save a VTuber you like
조건에 맞는 버튜버가 없어요|||条件に合うVTuberはいません|||No VTubers match your filters
검색어나 탐색 조건을 바꿔 보세요.|||検索語や条件を変えてみてください。|||Try changing your search or filters.
버튜버와 팬의 소개팅|||VTuberとファンをつなぐ出会い|||A first meeting for VTubers and fans
채널 운영자 확인|||チャンネル運営者確認済み|||Channel owner verified
방송 채널로 만나기|||配信チャンネルへ|||Visit streaming channel
나를 소개합니다|||自己紹介|||About me
이런 방송으로 만나요|||こんな配信をしています|||What I stream
방송 채널에서 소개를 확인해 보세요.|||配信チャンネルで紹介をご覧ください。|||Read more on the streaming channel.
SNS 소식 보기|||SNSの投稿を見る|||View social updates
첫 만남의 약속|||初めて会う日|||Our first meeting
Asia/Seoul 기준|||Asia/Seoul 基準|||Asia/Seoul time
내 캘린더에 저장|||カレンダーに保存|||Save to my calendar
정해진 날짜의 원래 시간대 기준입니다.|||登録された日付の元のタイムゾーンです。|||Shown in the event's original timezone.
어떤 활동을 하고 있을까?|||どんな活動をしているかな？|||What have they been streaming?
방송 활동 기록|||配信活動の記録|||Stream history
비슷한 콘텐츠의 만남|||似たコンテンツとの出会い|||Discover similar content
같은 플랫폼의 새로운 만남|||同じプラットフォームでの新しい出会い|||More VTubers on this platform
함께 만나보세요|||こちらもチェック|||Meet them too
VDébut · 브이데뷔|||VDébut · ブイデビュー|||VDébut
언제 만날까요?|||いつ会えるかな？|||When can we meet?
데뷔 일정 보기|||デビュー日程を見る|||View debut schedules
어떤 버튜버일까요?|||どんなVTuberかな？|||Who is this VTuber?
나를 소개하고 싶어요|||自分を紹介したい|||I'd like to introduce myself
데뷔 소식 등록|||デビューのお知らせを登録|||Share a debut
데뷔 날짜가 아직 정해지지 않았어요.|||デビュー日がまだ決まっていません。|||My debut date isn't set yet.
이미 데뷔한 버튜버도 등록할 수 있나요?|||デビュー済みでも登録できますか？|||Can VTubers who have debuted register?
등록하면 바로 공개되나요?|||登録するとすぐ公開されますか？|||Is my registration published immediately?
등록한 정보를 수정하고 싶어요.|||登録した情報を修正したいです。|||I'd like to correct my registered information.
관심 목록은 다른 기기에서도 보이나요?|||お気に入りは別の端末でも見られますか？|||Can I see favorites on another device?
통계는 어떤 방송을 보여주나요?|||統計にはどの配信が含まれますか？|||Which streams are included in statistics?
처음 이용하시나요?|||初めてご利用ですか？|||New here?
VDébut 이용 가이드|||VDébut 利用ガイド|||VDébut guide
팬이라면|||ファンの方|||For fans
데뷔 일정 둘러보기|||デビュー日程を探す|||Explore debut schedules
버튜버라면|||VTuberの方|||For VTubers
나의 데뷔 등록하기|||自分のデビューを登録|||Register my debut
자주 묻는 질문|||よくある質問|||Frequently asked questions
함께 정확한 소개를 만들어요|||一緒に正確な紹介を作りましょう|||Help keep profiles accurate
문의·정보 정정|||お問い合わせ・情報修正|||Contact and corrections
문의 유형|||お問い合わせの種類|||Inquiry type
정보 정정|||情報修正|||Information correction
일정 수정|||日程修正|||Schedule correction
소개 삭제 요청|||紹介の削除依頼|||Profile removal request
등록 접수 확인|||登録受付の確認|||Registration inquiry
기능 제안|||機能の提案|||Feature suggestion
기타 문의|||その他のお問い合わせ|||Other inquiry
관련 페이지 주소|||該当ページのURL|||Related page URL
수정이 필요한 소개 페이지 주소|||修正が必要な紹介ページのURL|||URL of the profile to correct
문의 내용|||お問い合わせ内容|||Your message
확인이 필요한 내용과 공식 출처를 적어 주세요.|||確認が必要な内容と公式の情報源をご記入ください。|||Describe the issue and include an official source.
연락 이메일|||連絡先メール|||Contact email
선택 입력 · 공개되지 않습니다.|||任意・公開されません。|||Optional · Not public.
접수 중…|||送信中…|||Submitting…
문의 접수하기|||お問い合わせを送信|||Send inquiry
이메일 문의:|||メールでのお問い合わせ：|||Email:
등록·정보 정정 안내|||登録・情報修正のご案内|||Registration and corrections
직접 등록·접수 확인 정보 안내|||登録・受付確認情報について|||Registration and receipt information
데뷔 등록|||デビュー登録|||Register debut
소개 등록|||紹介登録|||Register profile
소유권 신청|||所有権申請|||Ownership request
문의·정정|||お問い合わせ・修正|||Contact and corrections
소개 수정|||紹介修正|||Edit profile
VDébut 운영|||VDébut 運営|||VDébut administration
등록·문의 검토|||登録・お問い合わせの確認|||Review registrations and inquiries
로그아웃|||ログアウト|||Log out
운영자 로그인|||管理者ログイン|||Admin login
아이디|||ユーザー名|||Username
비밀번호|||パスワード|||Password
확인 중…|||確認中…|||Checking…
로그인|||ログイン|||Log in
검토 대기|||確認待ち|||Pending review
처리 완료|||対応済み|||Completed
보완 요청|||補足依頼|||Changes requested
접수 목록|||受付一覧|||Request list
새로고침|||更新|||Refresh
접수 목록 확인 중|||受付一覧を読み込み中|||Loading requests
문의|||お問い合わせ|||Inquiry
내용 확인 →|||内容を確認 →|||View details →
해당 상태의 신청이 없습니다|||この状態の申請はありません|||No requests with this status
활동명|||活動名|||Display name
소개|||紹介|||Introduction
플랫폼|||プラットフォーム|||Platform
증빙 주소|||確認資料のURL|||Evidence URL
신청 내용|||申請内容|||Request details
데뷔 날짜|||デビュー日|||Debut date
데뷔 시간|||デビュー時刻|||Debut time
일정 상태|||日程の状態|||Schedule status
예정 월|||予定月|||Expected month
시간대|||タイムゾーン|||Timezone
관련 페이지|||関連ページ|||Related page
이미지 주소|||画像URL|||Image URL
소속|||所属|||Agency
국가|||国|||Country
답변|||回答|||Reply
안내·보완 사유|||案内・補足理由|||Notes and requested changes
답변 완료|||回答済みにする|||Complete reply
검토 후 승인|||確認後に承認|||Approve after review
데뷔 캘린더|||デビューカレンダー|||Debut calendar
버튜버 탐색|||VTuberを探す|||Explore VTubers
버튜버 조회|||VTuber一覧|||Search VTubers
버튜버 찾기|||VTuberを探す|||Find VTubers
방송 통계|||配信統計|||Stream statistics
버튜버 소개 등록|||VTuber紹介登録|||Register a VTuber profile
이용 가이드|||利用ガイド|||Guide
개인정보처리방침|||プライバシーポリシー|||Privacy policy
이용약관|||利用規約|||Terms of use
접수 상태 확인|||受付状況の確認|||Request status
버튜버 소개|||VTuber紹介|||VTuber profile
소개를 불러오는 중이에요|||紹介を読み込んでいます|||Loading profile
버튜버 소개를 찾을 수 없어요|||VTuberの紹介が見つかりません|||VTuber profile not found
다른 버튜버 만나보기|||別のVTuberを探す|||Meet another VTuber
새 등록·문의 검토|||新しい登録・お問い合わせ|||New registrations and inquiries
기존 신청·버튜버 관리|||既存の申請・VTuber管理|||Existing requests and VTuber management
페이지를 찾을 수 없어요|||ページが見つかりません|||Page not found
데뷔 캘린더로|||デビューカレンダーへ|||Back to debut calendar
본문으로 바로가기|||本文へ移動|||Skip to content
주요 메뉴|||メインメニュー|||Main menu
메뉴 닫기|||メニューを閉じる|||Close menu
메뉴 열기|||メニューを開く|||Open menu
전체 메뉴|||すべてのメニュー|||All menus
개발 페이지|||開発ページ|||Development page
화면을 불러오고 있어요|||画面を読み込んでいます|||Loading page
서비스 안내|||サービス案内|||Service information
서비스 소개|||サービス紹介|||About
운영자 관리|||管理者ページ|||Administration
빠른 메뉴|||クイックメニュー|||Quick navigation
관심 목록|||お気に入り|||Favorites
방송 채널 URL 입력|||配信チャンネルURLの入力|||Enter streaming channel URL
치지직 · SOOP · 유튜브 · 트위치 지원|||CHZZK・SOOP・YouTube・Twitch 対応|||Supports CHZZK, SOOP, YouTube and Twitch
방송 채널 URL|||配信チャンネルURL|||Streaming channel URL
방송국 또는 라이브 주소를 붙여넣어 주세요.|||チャンネルまたはライブ配信URLを貼り付けてください。|||Paste your channel or live stream URL.
정보 불러오기|||情報を取得|||Load information
지원하는 URL ·|||対応URL ·|||Supported URL ·
불러온 방송국 프로필 정보|||取得したチャンネルのプロフィール|||Loaded channel profile
자동 수집 완료|||取得完了|||Information loaded
방송국 정보를 확인해 주세요|||チャンネル情報をご確認ください|||Check your channel information
채널 활동명|||チャンネルの活動名|||Channel display name
불러온 정보도 수정할 수 있어요.|||取得した情報も修正できます。|||You can edit the loaded information.
채널 대표 문구 / 소개글|||チャンネルのキャッチコピー・紹介|||Channel tagline / introduction
소개글 자동 추출|||紹介を自動取得|||Introduction loaded automatically
어떤 방송인지 팬들에게 소개해 주세요.|||どんな配信かファンに紹介してください。|||Tell fans what you stream.
/ 600자|||/ 600文字|||/ 600 characters
데뷔 일정 · 공지 링크|||デビュー日程・告知リンク|||Debut schedule and announcement
데뷔 일정 설정|||デビュー日程の設定|||Set debut schedule
표시는 필수 항목|||は必須項目です|||marks a required field
데뷔 일정 없이 소개만 등록|||デビュー日程なしで紹介のみ登録|||Register a profile without a debut schedule
데뷔 날짜 미정|||デビュー日未定|||Debut date TBD
데뷔 예정 월|||デビュー予定月|||Expected debut month
데뷔 일자|||デビュー日|||Debut date
데뷔 시간 (KST 기준)|||デビュー時刻 (KST)|||Debut time (KST)
시간 미정|||時刻未定|||Time TBD
공지 원문 링크 (선택)|||告知の元リンク (任意)|||Original announcement link (optional)
등록 정보의 공개와|||登録情報の公開と|||I agree to publish this information and accept the
에 동의합니다.|||に同意します。|||.
신청 중…|||申請中…|||Submitting…
소개 등록 신청|||紹介の登録を申請|||Submit profile registration
데뷔 일정 등록 신청|||デビュー日程を申請|||Submit debut registration
등록 신청은 운영자 검토 후 공개됩니다.|||登録申請は運営の確認後に公開されます。|||Registrations are published after admin review.
데뷔 하이라이트|||デビューハイライト|||Debut highlights
신규 버튜버 데뷔 캘린더|||新人VTuberデビューカレンダー|||New VTuber debut calendar
데뷔 하이라이트를 불러오는 중이에요|||デビューハイライトを読み込み中|||Loading debut highlights
데뷔 하이라이트를 불러오지 못했어요|||デビューハイライトを読み込めませんでした|||Could not load debut highlights
월 데뷔|||月のデビュー||| debuts this month
이번 주 데뷔|||今週のデビュー|||This week's debuts
금월|||今月|||This month
데뷔|||デビュー|||Debut
통계 분석 목적|||統計の表示目的|||Statistics view
종합|||総合|||Overview
콘텐츠 탐색|||コンテンツを探す|||Explore content
방송 시간대|||配信時間帯|||Streaming times
활동 중 · 데뷔 일정 등록 없음|||活動中・デビュー日程未登録|||Active · No debut schedule registered
{0}월 · 날짜 미정|||{0}月 · 日付未定|||{0} · Date TBD
{0} · 시간 미정 ({1})|||{0} · 時刻未定 ({1})|||{0} · Time TBD ({1})
일정 확인 중|||日程を確認中|||Schedule being checked
관심 목록 저장 실패 · 다시 시도|||お気に入りの保存に失敗・再試行|||Could not save favorite · Retry
관심 목록에서 제거|||お気に入りから削除|||Remove from favorites
관심 목록에 저장|||お気に入りに保存|||Save to favorites
브라우저 저장을 허용해 주세요.|||ブラウザの保存を許可してください。|||Allow browser storage to save favorites.
주소 복사|||URLをコピー|||Copy link
주소 공유|||URLを共有|||Share link
복사 완료|||コピーしました|||Copied
복사 실패 · 주소를 직접 복사해 주세요.|||コピーに失敗しました。URLを手動でコピーしてください。|||Copy failed. Please copy the URL manually.
닫기|||閉じる|||Close
이제, 당신을 만날 차례|||次は、あなたに会う番|||It's time to meet you
곧 데뷔하나요?|||もうすぐデビューですか？|||Debuting soon?
데뷔 등록하기|||デビューを登録|||Register debut
선택하지 않음|||選択しない|||Not selected
영국|||英国|||United Kingdom
대만|||台湾|||Taiwan
기타 국가|||その他の国|||Other country
나의 소개|||自己紹介|||My introduction
프로필 이미지 주소|||プロフィール画像URL|||Profile image URL
어디서 만날 수 있나요?|||どこで会えますか？|||Where can fans find you?
방송 채널 주소|||配信チャンネルURL|||Streaming channel URL
X / SNS 주소|||X・SNSのURL|||X / social URL
언제 데뷔하나요?|||いつデビューしますか？|||When is your debut?
날짜와 시간 확정|||日時確定|||Date and time confirmed
날짜 확정 · 시간 미정|||日付確定・時刻未定|||Date confirmed · Time TBD
예정 월만 확정 · 날짜 미정|||予定月のみ確定・日付未定|||Month confirmed · Date TBD
일정의 시간대|||日程のタイムゾーン|||Event timezone
접수 안내|||受付のご案内|||Submission information
이렇게 소개됩니다|||このように紹介されます|||This is how your profile appears
입력하지 않음|||未入力|||Not provided
및|||と|||and
수정하기|||修正する|||Edit
처리 중…|||処理中…|||Processing…
공개 내용 확인|||公開内容を確認|||Review public information
변경 사항 저장|||変更を保存|||Save changes
등록 신청하기|||登録を申請|||Submit registration
나의 소개 미리보기|||自己紹介のプレビュー|||Profile preview
등록 가이드 보기|||登録ガイドを見る|||View registration guide
신청|||申請|||Request
문의가 접수됐어요|||お問い合わせを受け付けました|||Your inquiry has been received
접수 번호|||受付番号|||Reference number
비공개 확인 키|||非公開の確認キー|||Private access key
접수 정보 복사|||受付情報をコピー|||Copy receipt information
문의 답변 확인|||お問い合わせの回答を確認|||View inquiry reply
데뷔 일정 등록|||デビュー日程登録|||Register debut schedule
등록 신청이 접수됐어요|||登録申請を受け付けました|||Your registration has been received
보완 필요|||補足が必要|||Changes needed
소유권 확인|||所有権確認|||Ownership verification
문의·정정 요청|||お問い合わせ・修正依頼|||Inquiry and correction request
내가 전한 데뷔 소식|||あなたのデビューのお知らせ|||Your debut announcement
접수할 때 발급받은 키|||受付時に発行されたキー|||Key issued when you submitted
상태 확인|||状況を確認|||Check status
접수 상태를 확인하고 있어요|||受付状況を確認しています|||Checking request status
접수일|||受付日|||Submitted on
1 접수 완료|||1 受付完了|||1 Received
2 검토|||2 確認|||2 Review
관리 권한 확인|||管理権限の確認|||Management access verified
답변 확인|||回答確認|||View reply
소개 공개|||紹介公開|||Profile published
신청 처리가 완료됐어요.|||申請の対応が完了しました。|||Your request has been processed.
운영자 안내|||運営からのご案内|||Admin notes
공개 소개 보기|||公開された紹介を見る|||View published profile
보완 후 다시 신청|||補足して再申請|||Revise and resubmit
이 브라우저에 저장한 관심 목록이에요. 소개와 다음 데뷔 소식을 다시 확인하세요.|||このブラウザに保存したお気に入りです。紹介や次のデビュー予定を確認できます。|||Your favorites saved in this browser. Revisit profiles and upcoming debuts.
플랫폼과 방송 콘텐츠, 소개를 살펴보고 나만의 버튜버를 찾아보세요.|||配信プラットフォームや内容、紹介からお気に入りのVTuberを探しましょう。|||Find your favorite VTuber by platform, content and profile.
소개 카드의 하트를 누르면 여기서 다시 만날 수 있어요.|||紹介カードのハートを押すと、ここからまた会えます。|||Tap the heart on a profile card to find them here again.
아직 만나지 못한 버튜버와, 그 방송을 좋아하게 될 팬을 연결합니다.|||まだ出会っていないVTuberと、その配信を好きになるファンをつなぎます。|||Connecting VTubers with fans who have yet to discover them.
새로운 만남은, 아는 것에서 시작하니까|||新しい出会いは、知ることから|||Every new connection starts with getting to know someone.
누가 데뷔하는지,|||誰がデビューするのか、|||Who is debuting,
어떤 방송을 하는지.|||どんな配信をするのか。|||and what they stream.
여러 나라와 방송 플랫폼에서 새로운 버튜버가 첫 방송을 시작합니다. VDébut에서는 데뷔 일정과 소개를 함께 살펴보고, 마음이 가는 버튜버의 방송 채널로 찾아갈 수 있어요.|||さまざまな国やプラットフォームで新しいVTuberが初配信を迎えます。VDébutではデビュー予定と紹介を確認して、気になるVTuberの配信チャンネルへアクセスできます。|||New VTubers are starting their first streams across countries and platforms. Browse debut schedules and profiles on VDébut, then visit a channel that interests you.
달력에서 데뷔 날짜와 시간, 방송 플랫폼을 확인하세요.|||カレンダーでデビュー日時と配信プラットフォームを確認しましょう。|||Check debut dates, times and streaming platforms on the calendar.
소개와 주요 콘텐츠를 살펴보며 내 취향의 방송을 찾아보세요.|||紹介や主なコンテンツから、好みの配信を探しましょう。|||Explore profiles and content to find streams you enjoy.
신규 데뷔 소식이나 활동 중인 나의 소개를 직접 등록하세요.|||デビュー予定や活動中のプロフィールを自分で登録しましょう。|||Submit your upcoming debut or active VTuber profile.
예정 월만 정해졌다면 날짜 미정으로, 날짜만 정해졌다면 시간 미정으로 등록할 수 있어요.|||予定月だけ決まっている場合は日付未定、日付だけなら時間未定で登録できます。|||You can submit a planned month with the date undecided, or a date with the time undecided.
버튜버 소개 등록에서 데뷔 일정 없이 활동명과 방송 채널, 소개를 등록할 수 있어요.|||VTuber紹介登録では、デビュー予定がなくても活動名・配信チャンネル・紹介を登録できます。|||Use profile registration to submit your name, channel and introduction without a debut schedule.
운영자가 등록 정보와 방송 채널을 검토한 뒤 공개합니다.|||運営が登録情報と配信チャンネルを確認してから公開します。|||The team reviews your information and channel before publishing.
문의·정보 정정 화면에서 관련 페이지 주소와 수정 내용을 알려주세요. 운영자가 확인한 뒤 처리합니다.|||お問い合わせ・情報訂正画面で、該当ページのURLと修正内容をお知らせください。運営が確認して対応します。|||Send the page URL and requested changes through Contact / corrections. The team will review your request.
현재 관심 목록은 사용 중인 브라우저에 저장됩니다. 브라우저 데이터를 삭제하거나 다른 기기를 사용하면 같은 목록이 나타나지 않아요.|||お気に入りは現在のブラウザに保存されます。ブラウザのデータを削除した場合や別の端末では、同じ一覧は表示されません。|||Favorites are stored in this browser. Clearing browser data or using another device will not show the same list.
현재 통계는 치지직과 SOOP에서 수집된 방송 활동 기록을 제공합니다. 전체 방송 통계와 버튜버 소개 목록의 대상은 다를 수 있어요.|||現在の統計はCHZZKとSOOPで収集した配信活動の記録です。配信統計とVTuber紹介一覧では対象が異なる場合があります。|||Statistics currently show streaming activity collected from CHZZK and SOOP. Their coverage may differ from the VTuber directory.
새로운 버튜버를 만나는 방법부터 나의 데뷔 소식을 알리는 방법까지.|||新しいVTuberとの出会い方から、自分のデビューの告知まで。|||From discovering VTubers to sharing your own debut.
달력에서 관심 있는 날짜를 선택하세요.|||カレンダーで気になる日付を選びましょう。|||Choose a date on the calendar.
버튜버의 소개와 방송 콘텐츠를 확인하세요.|||VTuberの紹介と配信内容を確認しましょう。|||Explore the VTuber's profile and content.
관심 목록이나 캘린더에 저장하고 방송 채널에서 만나요.|||お気に入りやカレンダーに保存して、配信チャンネルで会いましょう。|||Save to favorites or your calendar, then meet them on their channel.
방송 채널과 나의 소개, 데뷔 일정을 등록하세요.|||配信チャンネル、自己紹介、デビュー予定を登録しましょう。|||Submit your channel, introduction and debut schedule.
공개된 소개 주소를 홍보에 활용하세요.|||公開された紹介ページのURLを告知に活用しましょう。|||Share your published profile URL to promote your streams.
잘못된 정보, 일정 수정·삭제 요청이나 서비스 의견을 알려주세요.|||情報の誤り、予定の修正・削除依頼、サービスへのご意見をお寄せください。|||Report incorrect information, request schedule changes or removal, or share feedback.
문의 처리에 필요한 정보 제공과 개인정보처리방침에 동의합니다.|||お問い合わせ対応に必要な情報の提供とプライバシーポリシーに同意します。|||I agree to provide the information needed to handle this inquiry and to the privacy policy.
접수 후 비공개 확인 키로 답변을 확인할 수 있어요.|||受付後、非公開の確認キーで回答を確認できます。|||After submitting, use your private access key to check the reply.
등록 신청은 검토 후 공개됩니다. 타인의 정보나 이미지에는 사용 권한과 출처가 필요합니다.|||登録申請は審査後に公開されます。他者の情報や画像には利用権限と出典が必要です。|||Submissions are published after review. You need permission and attribution for others' information or images.
등록 정보의 수정·삭제와 채널 변경은 문의 화면으로 요청할 수 있습니다. 운영자가 요청 내용과 공식 채널을 확인한 뒤 처리합니다.|||登録情報の修正・削除やチャンネル変更はお問い合わせ画面から依頼できます。運営が内容と公式チャンネルを確認して対応します。|||Request profile edits, removal or channel changes through Contact. The team checks the request and official channel before acting.
활동명·소개·방송 채널·콘텐츠·일정은 소개 공개를 위해 사용됩니다. 선택 입력한 연락 이메일과 문의 첨부 내용은 접수 확인·문의 처리에 사용되며 공개 소개에 표시되지 않습니다.|||活動名・紹介・配信チャンネル・コンテンツ・予定は紹介の公開に使用します。任意の連絡用メールと問い合わせ添付内容は受付確認・問い合わせ対応に使用し、公開紹介には表示しません。|||Your name, introduction, channel, content and schedule are used to publish your profile. Optional contact email and inquiry attachments are used to process submissions and inquiries and are not shown on public profiles.
문의 답변 조회용 확인 키와 관심 목록은 사용한 브라우저에 저장됩니다. 데뷔·소개 등록에는 개인 관리용 확인 키를 표시하거나 브라우저에 저장하지 않습니다. 서버에는 확인 키의 해시와 과도한 접수 제한을 위한 접속 주소 해시가 저장됩니다. 관리자는 접수 처리에 필요한 정보를 조회합니다.|||問い合わせ回答用の確認キーとお気に入りは使用したブラウザに保存されます。デビュー・紹介登録では個人管理用の確認キーを表示・保存しません。サーバーには確認キーのハッシュと過剰な申請を制限するための接続元アドレスのハッシュを保存します。管理者は対応に必要な情報を閲覧します。|||Inquiry access keys and favorites are stored in the browser used. Debut and profile submissions do not display or store personal management keys in the browser. The server stores hashed access keys and hashed connection addresses to limit excessive submissions. Administrators access information needed to process requests.
정보 열람·정정·삭제는 문의 화면 또는 ru_0120@naver.com으로 요청할 수 있습니다.|||情報の閲覧・訂正・削除はお問い合わせ画面またはru_0120@naver.comへご依頼ください。|||Request access, correction or deletion through Contact or ru_0120@naver.com.
접수된 데뷔 일정과 소개를 확인하고, 검토 후 공개하세요.|||受け付けたデビュー予定と紹介を確認し、審査後に公開してください。|||Review submitted debut schedules and profiles before publishing.
등록된 공식 채널의 운영자가 확인 문구를 게시했는지 직접 확인했습니다.|||登録された公式チャンネルの運営者が確認文を掲載したことを直接確認しました。|||I personally verified that the official channel operator posted the verification text.
검토 내용이나 문의 답변을 적어 주세요. 보완 처리 시 사유가 필요합니다.|||審査内容や問い合わせへの回答を入力してください。補足依頼には理由が必要です。|||Enter review notes or an inquiry reply. A reason is required when requesting revisions.
신규 버튜버 데뷔 캘린더 · 데뷔 일정과 소개 | VDébut|||新人VTuberデビューカレンダー・予定と紹介 | VDébut|||New VTuber debut calendar · Schedules and profiles | VDébut
신규 버튜버 데뷔 캘린더 · 데뷔 일정과 소개|||新人VTuberデビューカレンダー・予定と紹介|||New VTuber debut calendar · Schedules and profiles
나, 데뷔합니다 · 데뷔 등록|||私、デビューします・デビュー登録|||I'm debuting · Submit a debut
버튜버 탐색 · 소개와 방송 콘텐츠|||VTuberを探す・紹介と配信内容|||Explore VTubers · Profiles and content
버튜버 찾기 · 소개와 방송 콘텐츠|||VTuberを探す・紹介と配信内容|||Find VTubers · Profiles and content
{0} | VDébut|||{0} | VDébut|||{0} | VDébut
{0} · 소개와 데뷔 일정 | VDébut|||{0}・紹介とデビュー予定 | VDébut|||{0} · Profile and debut schedule | VDébut
신규 버튜버의 데뷔 날짜·시간·방송 플랫폼을 캘린더에서 확인하세요. 관심 있는 버튜버의 소개를 살펴보고, 나의 데뷔 소식도 직접 등록할 수 있습니다.|||新人VTuberのデビュー日時と配信プラットフォームをカレンダーで確認。気になるVTuberの紹介を見たり、自分のデビュー予定を登録したりできます。|||Check new VTuber debut dates, times and platforms on the calendar. Explore profiles and submit your own debut.
버튜버의 소개와 데뷔 일정, 방송 활동을 확인하고 새로운 만남을 시작하세요.|||VTuberの紹介、デビュー予定、配信活動を確認して、新しい出会いを見つけましょう。|||Discover VTuber profiles, debut schedules and streaming activity.
주소를 확인하거나 데뷔 캘린더에서 새로운 만남을 찾아보세요.|||URLを確認するか、デビューカレンダーから新しい出会いを探してください。|||Check the URL or discover someone new on the debut calendar.
VDébut · 버튜버와 팬의 소개팅|||VDébut・VTuberとファンの出会い|||VDébut · Where VTubers and fans meet
새로운 VDébut 화면을 확인하고 있어요.|||新しいVDébutの画面を表示しています。|||You are viewing the new VDébut interface.
방송국 정보를 불러오고 있어요.|||チャンネル情報を取得しています。|||Loading channel information.
방송국 정보를 불러왔어요. 활동명과 소개를 확인해 주세요.|||チャンネル情報を取得しました。活動名と紹介を確認してください。|||Channel loaded. Please check your name and introduction.
지원하는 방송 플랫폼의 HTTPS 주소를 입력해 주세요.|||対応する配信プラットフォームのHTTPS URLを入力してください。|||Enter an HTTPS channel URL from a supported platform.
방송국 정보를 불러온 뒤 다시 신청해 주세요.|||チャンネル情報を取得してから再度申請してください。|||Load your channel information before submitting.
데뷔 날짜와 시간을 확인해 주세요.|||デビュー日時を確認してください。|||Check the debut date and time.
채널 활동명을 입력해 주세요.|||チャンネルの活動名を入力してください。|||Enter your channel display name.
공지 원문 링크는 HTTPS 주소로 입력해 주세요.|||告知の元リンクはHTTPS URLで入力してください。|||Enter the original announcement link as an HTTPS URL.
등록 정보의 공개와 이용 동의를 확인해 주세요.|||登録情報の公開と利用への同意を確認してください。|||Confirm your consent to publish and use the submitted information.
방송 주소를 입력하면 플랫폼을 자동으로 인식합니다.|||配信URLを入力するとプラットフォームを自動判定します。|||The platform is detected from your channel URL.
URL 입력 시 활동명과 소개도 불러옵니다.|||URLを入力すると活動名と紹介も取得します。|||Your name and introduction are also loaded from the URL.
채널의 활동명과 프로필 이미지가 이곳에 표시됩니다.|||チャンネルの活動名とプロフィール画像がここに表示されます。|||Your channel name and profile image will appear here.
불러온 문구를 확인하고 나만의 소개로 수정할 수 있습니다.|||取得した文章を確認し、自分の紹介に修正できます。|||Review the imported text and edit your introduction.
한국 표준시 Asia/Seoul (KST, UTC+9) 기준으로 등록하며 캘린더에서는 선택한 시간대로 표시합니다.|||韓国標準時Asia/Seoul（KST、UTC+9）で登録し、カレンダーでは選択したタイムゾーンで表示します。|||Schedules are submitted in Asia/Seoul (KST, UTC+9) and displayed in the calendar's selected time zone.
https://x.com/… 또는 데뷔 공지 주소|||https://x.com/… またはデビュー告知URL|||https://x.com/… or a debut announcement URL
X 등에 올린 공지 주소를 남겨주세요. HTTPS 주소를 사용할 수 있습니다.|||Xなどに掲載した告知のHTTPS URLを入力してください。|||Add the HTTPS URL of your announcement on X or another site.
{0} 데뷔 방송|||{0}のデビュー配信|||{0}'s debut stream
치지직 · SOOP · 유튜브 · 트위치의 데뷔 날짜와 소개를 한눈에 확인하세요.|||CHZZK・SOOP・YouTube・Twitchのデビュー日と紹介をまとめて確認しましょう。|||Explore debut dates and profiles across CHZZK, SOOP, YouTube and Twitch.
방송 활동과 지난 기록을 살펴보세요.|||配信活動と過去の記録を確認しましょう。|||Explore streaming activity and past records.
치지직·SOOP의 방송 통계에서 인기 콘텐츠와 활동 시간대를 살펴보세요.|||CHZZK・SOOPの配信統計で人気コンテンツや活動時間帯を確認しましょう。|||Explore popular content and streaming times in CHZZK and SOOP statistics.
데뷔 소식과 나의 소개를 등록하고 새로운 팬을 만나보세요.|||デビュー予定や自己紹介を登録して、新しいファンと出会いましょう。|||Share your debut and profile to meet new fans.
나의 활동명|||自分の活動名|||Your display name
선택한 플랫폼의 올바른 HTTPS 채널 주소를 입력해 주세요.|||選択したプラットフォームの正しいHTTPSチャンネルURLを入力してください。|||Enter a valid HTTPS channel URL for the selected platform.
날짜·시간·시간대를 확인해 주세요.|||日付・時間・タイムゾーンを確認してください。|||Check the date, time and time zone.
공개 정보와 이용 동의를 확인해 주세요.|||公開情報と利用への同意を確認してください。|||Check your public information and consent.
소개와 일정|||紹介と予定|||Profile and schedule
2 공개 내용 확인|||2 公開内容の確認|||2 Review public information
어떤 버튜버인가요?|||どんなVTuberですか？|||What kind of VTuber are you?
팬이 처음 만나는 나의 소개를 작성해 주세요.|||ファンが最初に読む自己紹介を書いてください。|||Write an introduction for fans meeting you for the first time.
팬들에게 불리고 싶은 이름|||ファンに呼んでほしい名前|||The name fans should call you
어떤 방송을 하는지, 어떤 매력을 만나볼 수 있는지 소개해 주세요.|||配信内容や自分の魅力を紹介してください。|||Introduce your streams and what makes them special.
/2,000 · 작성한 내용이 소개 페이지에 공개됩니다.|||/2,000・記入内容は紹介ページで公開されます。|||/2,000 · This text will appear on your public profile.
노래, 게임, 이야기 · 쉼표로 구분|||歌、ゲーム、雑談・カンマで区切る|||Singing, gaming, chatting · Separate with commas
한국어, 일본어 · 쉼표로 구분|||韓国語、日本語・カンマで区切る|||Korean, Japanese · Separate with commas
사용 권한이 있는 이미지의 HTTPS 주소|||利用権限のある画像のHTTPS URL|||HTTPS URL of an image you have permission to use
개인 활동이면 비워 두세요.|||個人活動の場合は空欄にしてください。|||Leave blank if you are independent.
나의 공식 방송 채널 주소|||自分の公式配信チャンネルURL|||Your official channel URL
방송 채널 변경은 문의를 통해 신청해 주세요.|||チャンネル変更はお問い合わせから申請してください。|||Request channel changes through Contact.
접수 후 비공개 확인 키로 처리 상태를 확인할 수 있어요. 등록은 검토 후 공개됩니다.|||受付後、非公開の確認キーで処理状況を確認できます。登録は審査後に公開されます。|||Use your private access key to check progress after submitting. Profiles are published after review.
 · {0} 기준|||・{0}基準||| · In {0}
공개할 정보와 이미지 사용 권한을 확인했으며,|||公開情報と画像の利用権限を確認し、|||I have checked the public information and image permissions, and agree to the
저장하면 공개 소개에 반영됩니다.|||保存すると公開紹介に反映されます。|||Saving updates your public profile.
검토 후 공개됩니다. 연락 이메일은 공개되지 않으며 소유권은 별도로 확인합니다.|||審査後に公開されます。連絡用メールは非公開で、所有権は別途確認します。|||Published after review. Contact email stays private; ownership is verified separately.
입력한 내용을 바탕으로 보여주는 미리보기입니다.|||入力内容に基づくプレビューです。|||A preview based on your entries.
아래 확인 키로 운영자의 답변을 확인할 수 있어요.|||下の確認キーで運営の回答を確認できます。|||Use the access key below to check the team's reply.
다른 기기에서도 확인하려면 키를 별도로 보관해 주세요. 다른 사람에게 공유하지 마세요.|||別の端末で確認する場合はキーを別途保存してください。他の人には共有しないでください。|||Save this key to check from another device. Do not share it with others.
방송 채널 정보를 불러오고, 소개와 일정을 확인해 주세요.|||チャンネル情報を取得して、紹介と予定を確認してください。|||Load your channel, then review your introduction and schedule.
등록 검토 상태와 공개된 소개 주소를 확인하세요.|||登録の審査状況と公開された紹介URLを確認できます。|||Check review progress and your published profile URL.
등록 정보와 채널을 확인하고 있어요. 처리 결과는 이 화면에서 확인할 수 있습니다.|||登録情報とチャンネルを確認中です。処理結果はこの画面で確認できます。|||Your information and channel are being reviewed. Check the result here.
아래 내용을 확인하고 보완해 다시 신청해 주세요.|||以下の内容を確認し、補足して再申請してください。|||Review the notes below, revise and resubmit.
현재 등록된 {0} 데뷔 일정이 없습니다.|||現在、{0}のデビュー予定は登録されていません。|||No {0} debut schedules are currently registered.
이전 버튜버|||前のVTuber|||Previous VTuber
다음 버튜버|||次のVTuber|||Next VTuber
생방송 바로가기|||ライブ配信へ|||Watch live
방송국 채널 바로가기|||配信チャンネルへ|||Visit channel
데뷔일|||デビュー日|||Debut
생방송 진행 중|||ライブ配信中|||Live now
운영자가 등록 정보와 방송 채널을 확인한 뒤 공개합니다.|||運営が登録情報と配信チャンネルを確認してから公開します。|||The team checks your information and channel before publishing.
데뷔 일정 등록|||デビュー予定の登録|||Submit a debut schedule
요청을 처리하지 못했습니다.|||リクエストを処理できませんでした。|||Your request could not be processed.
접수 번호: {0}\n확인 키: {1}|||受付番号: {0}\n確認キー: {1}|||Request ID: {0}\nAccess key: {1}
통합 데뷔 심사 & 버튜버 관리|||デビュー申請審査・VTuber管理|||Debut review & VTuber management
포털 소유권·문의 접수|||ポータル所有権・お問い合わせ|||Portal ownership & inquiries
언어 선택|||言語を選択|||Select language
{0} · 날짜 미정|||{0}・日付未定|||{0} · Date undecided
{0} · 시간 미정 ({1})|||{0}・時間未定（{1}）|||{0} · Time undecided ({1})
{0} 채널 바로가기|||{0}チャンネルへ|||Visit {0} channel
X(트위터) 데뷔 공지 확인하기|||X（Twitter）のデビュー告知を見る|||Check debut announcement on X (Twitter)
공식 데뷔 공지 확인하기|||公式デビュー告知を見る|||Check official debut announcement
데뷔 완료|||デビュー完了|||Debut completed
데뷔일|||デビュー日|||Debut date
역사적인 첫 방송 다시보기|||記念すべき初配信アーカイブ|||Debut stream archive
치지직|||CHZZK|||CHZZK
월|||月|||Mon
화|||火|||Tue
수|||水|||Wed
목|||木|||Thu
금|||金|||Fri
토|||土|||Sat
일|||日|||Sun
{0} {1}에서 데뷔했어요 · 오늘로 {2}일째예요|||{0}に{1}でデビューしました・今日で{2}日目です|||Debuted on {1} on {0} · Day {2} today
{0} {1}에서 데뷔할 예정이에요|||{0}に{1}でデビュー予定です|||Debuting on {1} on {0}
{0} {1} 방송을 주로 하는 {2} 버튜버예요.|||{0}は{1}の配信を中心に活動する{2}のVTuberです。|||{0} is a {2} VTuber who mainly streams {1}.
{0} {1} 버튜버예요.|||{0}は{1}のVTuberです。|||{0} is a {1} VTuber.
{0}(한국 시간)에 첫 방송을 했어요.|||{0}（韓国時間）に初配信を行いました。|||The first stream was on {0} (Korean time).
첫 방송은 {0}(한국 시간)이에요.|||初配信は{0}（韓国時間）です。|||The first stream is on {0} (Korean time).
{0}로 방송해요.|||{0}で配信しています。|||Streams in {0}.
{0} 소속이에요.|||{0}所属です。|||Part of {0}.
기간|||期間|||Period
{0}일|||{0}日|||{0} days
최근 {0}일|||直近{0}日|||Last {0} days
{0}일 동안 {1}번 방송했어요|||{0}日間で{1}回配信しました|||Streamed {1} times in {0} days
주로 {0}시에 켜요|||主に{0}時に配信を始めます|||usually starts at {0}:00
방송|||配信|||Streams
방송 시간|||配信時間|||Stream time
평균 시청자|||平均視聴者|||Average viewers
최고 시청자|||最高視聴者|||Peak viewers
회|||回|||times
시간|||時間|||h
주로 한 콘텐츠|||主な配信内容|||Main content
요일별 방송 시간|||曜日別の配信時間|||Stream time by weekday
공개 방송 기록 기준|||公開された配信記録に基づきます|||Based on public stream records
방송 기록 자세히 보기|||配信記録を詳しく見る|||See full stream records
데뷔 후 {0}주|||デビュー後{0}週|||{0} weeks since debut
데뷔 둘째 주보다 시청자가 {0}배로 늘었어요|||デビュー2週目より視聴者が{0}倍に増えました|||Viewers have grown {0}× since debut week 2
데뷔 둘째 주보다 시청자가 {0}%나 늘었어요|||デビュー2週目より視聴者が{0}%も増えました|||Viewers are up a whopping {0}% from debut week 2
데뷔 둘째 주보다 시청자가 {0}% 크게 늘었어요|||デビュー2週目より視聴者が{0}%大きく増えました|||Viewers are up a big {0}% from debut week 2
데뷔 둘째 주보다 시청자가 {0}% 늘었어요|||デビュー2週目より視聴者が{0}%増えました|||Viewers are up {0}% from debut week 2
데뷔 둘째 주보다 시청자가 조금 늘었어요 ({0}%)|||デビュー2週目より視聴者が少し増えました({0}%)|||Viewers are up a little from debut week 2 ({0}%)
최근 주 평균 시청자는 {0}명, 둘째 주와 거의 비슷해요|||直近週の平均視聴者は{0}人、2週目とほぼ同じです|||Latest-week average is {0} viewers, about the same as week 2
최근 주 평균 시청자는 {0}명이에요 · 둘째 주보다 {1}% 적어요|||直近週の平均視聴者は{0}人です · 2週目より{1}%少なめです|||Latest-week average is {0} viewers · {1}% fewer than week 2
최근 주 평균 시청자는 {0}명이에요 · 둘째 주의 {1}% 수준이에요|||直近週の平均視聴者は{0}人です · 2週目の{1}%ほどです|||Latest-week average is {0} viewers · about {1}% of week 2
데뷔 주 평균 시청자|||デビュー週の平均視聴者|||Debut-week average viewers
둘째 주 평균 시청자|||2週目の平均視聴者|||Week-2 average viewers
{0}주 평균 시청자|||{0}週目の平均視聴者|||Week-{0} average viewers
데뷔 주|||デビュー週|||Debut
데뷔 주는 첫 방송을 보러 온 시청자가 몰리는 때라 비교 기준에서 빼고, 둘째 주부터 비교해요.|||デビュー週は初配信を見に来る視聴者が集まる時期なので比較の基準から外し、2週目から比べています。|||Debut week draws a rush of first-stream viewers, so we compare from week 2 instead.
데뷔 후 시청자가 꾸준히 비슷해요|||デビュー後、視聴者数は安定しています|||Viewers have stayed steady since debut
최근 주 평균 시청자|||直近週の平均視聴者|||Latest-week average viewers
주차별 평균 시청자: {0}|||週ごとの平均視聴者: {0}|||Average viewers by week: {0}
주로 {0}요일 {1}~{2}시에 방송해요|||主に{0}曜日の{1}〜{2}時に配信しています|||Usually streams on {0}, {1}:00–{2}:00
방송 시간표|||配信スケジュール|||Stream schedule
요일별 시간대 방송 빈도|||曜日・時間帯別の配信頻度|||How often they stream by weekday and hour
평균 방송 길이|||平均配信時間|||Average stream length
{0}시간 {1}분|||{0}時間{1}分|||{0}h {1}m
{0}분|||{0}分|||{0}m
최근 방송|||最近の配信|||Latest stream
대체로 쉬는 날|||主な休みの日|||Usual day off
방송의 {0}%는 {1}지만, {2} 방송 때 {3}배 더 많이 봐요|||配信の{0}%は{1}ですが、{2}の配信では視聴者が{3}倍に増えます|||{0}% of streams are {1}, but {2} streams get {3}× more viewers
주로 {0} 방송을 해요|||主に{0}を配信しています|||Mostly streams {0}
콘텐츠|||配信内容|||Content
방송 시간 비중|||配信時間の割合|||Share of stream time
평소 대비|||普段と比べて|||Vs. usual
{0}시간|||{0}時間|||{0}h
배|||倍|||×
비슷|||同程度|||Similar
평소 = 이 채널의 최근 30일 평균 시청자({0}명)|||普段 = このチャンネルの直近30日の平均視聴者（{0}人）|||Usual = this channel's 30-day average viewers ({0})
공식 링크|||公式リンク|||Official links
방송 보러 가기|||配信を見る|||Watch streams
공지·일정|||お知らせ・予定|||News & schedule
소식|||お知らせ|||Updates
바로가기|||開く|||Open
상세 보기|||詳細|||Details
방송 기록|||配信記録|||Stream records
이 플랫폼은 아직 방송 기록을 모으지 않아요. 치지직·SOOP 채널의 방송을 기록하고 있어요.|||このプラットフォームの配信記録はまだ集めていません。CHZZK・SOOPのチャンネルを記録しています。|||We don't collect stream records for this platform yet. We record CHZZK and SOOP channels.
데뷔 이야기|||デビューの話|||Debut story
최근 방송 기록|||最近の配信記録|||Recent stream records
최근 30일 동안 {0}번, 모두 {1}시간 방송했어요.|||直近30日間で{0}回、合計{1}時間配信しました。|||Streamed {0} times for {1} hours in the last 30 days.
평균 시청자는 {0}명, 가장 많을 때는 {1}명이었어요.|||平均視聴者は{0}人、最も多い時は{1}人でした。|||Average viewers were {0}, with a peak of {1}.
가장 많이 한 콘텐츠는 「{0}」({1}%)예요.|||最も多く配信した内容は「{0}」（{1}%）です。|||Most streamed content was “{0}” ({1}%).
버튜버 DB|||VTuber DB|||VTuber DB
버튜버 DB · 데뷔일·소속·방송 기록|||VTuber DB・デビュー日・所属・配信記録|||VTuber DB · Debuts, agencies and stream records
VDébut에 등록된 버튜버를 한곳에 모았어요. 데뷔일, 소속, 주로 하는 방송과 방송 기록을 보고 마음에 드는 버튜버를 찾아보세요.|||VDébutに登録されたVTuberを一か所に集めました。デビュー日、所属、主な配信内容や配信記録を見て、気になるVTuberを見つけてください。|||Every VTuber registered on VDébut, in one place. Check debut dates, agencies, what they stream and their stream records to find someone you'll love.
이번 주 데뷔 일정|||今週のデビュー日程|||This week's debuts
{0} ~ {1}, 한국 시간 기준으로 {2}명이 데뷔해요.|||{0}〜{1}（韓国時間）に{2}人がデビューします。|||{2} VTubers debut between {0} and {1} (Korean time).
이번 주에는 아직 등록된 데뷔 일정이 없어요. 데뷔 캘린더에서 다른 주 일정을 살펴보세요.|||今週はまだ登録されたデビュー日程がありません。デビューカレンダーで他の週の日程をご覧ください。|||No debuts are registered for this week yet. Check other weeks on the debut calendar.
다음 주 데뷔 예정|||来週のデビュー予定|||Debuting next week
{0} ~ {1}에 {2}명이 데뷔할 예정이에요.|||{0}〜{1}に{2}人がデビュー予定です。|||{2} VTubers are scheduled to debut between {0} and {1}.
최근 데뷔한 버튜버|||最近デビューしたVTuber|||Recently debuted VTubers
지난 2주 동안 첫 방송을 시작한 버튜버예요.|||この2週間で初配信を迎えたVTuberです。|||VTubers who held their first stream in the past two weeks.
외부 링크와 책임 범위|||外部リンクと責任の範囲|||External links and responsibility
운영 주체|||運営者|||Operator
왜 만들었나요|||なぜ作ったのか|||Why we built it
정보는 어디에서 오나요|||情報の出どころ|||Where the information comes from
공개 기준|||公開基準|||Publishing standards
운영|||運営|||Operation
VDébut은 회원가입 없이 쓰는 서비스라, 꼭 필요한 정보만 받아요. 어떤 정보를 왜 받는지, 얼마나 보관하고 어떻게 지우는지 아래에 정리했어요.|||VDébutは会員登録なしで使えるサービスなので、本当に必要な情報だけを受け取ります。どんな情報をなぜ受け取るのか、どのくらい保管し、どう削除するのかを以下にまとめました。|||VDébut works without sign-up, so we only collect what we truly need. Below we explain what we collect and why, how long we keep it, and how we delete it.
어떤 정보를, 왜 받나요|||どんな情報を、なぜ受け取るのか|||What we collect and why
문의할 때: 문의 유형, 문의 내용, 관련 페이지 주소, 연락 이메일(선택)을 받아요. 문의에 답하는 데만 써요.|||お問い合わせのとき：お問い合わせの種類、内容、関連ページのURL、連絡用メール（任意）を受け取ります。お問い合わせへの回答にだけ使います。|||When you contact us: the inquiry type, your message, the related page address and a contact email (optional). We use them only to answer you.
데뷔 일정·소개를 등록할 때: 활동명, 소개, 방송 채널, 데뷔 일정, 이미지·영상 주소, 신청자 구분(본인·소속사·팬), 연락 이메일(선택)을 받아요. 검토해서 소개를 공개하고, 필요하면 연락드리는 데 써요. 연락 이메일은 공개 소개에 표시하지 않아요.|||デビュー日程・紹介を登録するとき：活動名、紹介、配信チャンネル、デビュー日程、画像・動画のURL、申請者区分（本人・事務所・ファン）、連絡用メール（任意）を受け取ります。確認したうえで紹介を公開し、必要なときにご連絡するために使います。連絡用メールは公開する紹介には表示しません。|||When you register a debut or profile: activity name, introduction, broadcast channel, debut schedule, image and video addresses, who is applying (the VTuber, an agency or a fan) and a contact email (optional). We use them to review and publish the profile and to contact you if needed. Contact emails are never shown on public profiles.
사이트를 이용할 때 자동으로: 접속 IP 주소, 브라우저·기기 정보, 방문한 페이지와 시간, 쿠키가 처리돼요. 접수 남용을 막고, 방문 현황을 살피고, 광고를 보여 주는 데 써요. 접속 IP 주소는 그대로 저장하지 않고 해시 값으로 바꿔 저장해요.|||サイトを利用するとき自動的に：アクセスIPアドレス、ブラウザ・端末の情報、閲覧したページと時刻、Cookieが処理されます。受付の乱用防止、アクセス状況の確認、広告の表示に使います。アクセスIPアドレスはそのまま保存せず、ハッシュ値に変えて保存します。|||Automatically when you use the site: your IP address, browser and device information, pages visited and times, and cookies. We use them to prevent abuse of submissions, understand visits and show ads. We never store your IP address as is; we store a hashed value instead.
이용자의 브라우저에만 저장: 언어 설정, 관심 목록, 문의 답변을 확인하는 확인 키는 쓰고 있는 브라우저에 저장돼요. 확인 키는 서버에 원래 값이 아니라 해시로만 저장해요.|||ご利用のブラウザにだけ保存：言語設定、お気に入りリスト、お問い合わせの回答を確認する確認キーは、お使いのブラウザに保存されます。確認キーはサーバーには元の値ではなくハッシュでのみ保存します。|||Stored only in your browser: your language setting, favorites list and the access key for checking replies are saved in the browser you use. On our server the access key is stored only as a hash, never the original.
얼마나 보관하나요|||どのくらい保管するのか|||How long we keep it
문의: 답변이 끝나고 1년이 지나면 문의 내용과 연락 이메일을 모두 지워요.|||お問い合わせ：回答が終わってから1年が過ぎると、お問い合わせの内容と連絡用メールをすべて削除します。|||Inquiries: one year after we finish replying, we delete both the message and the contact email.
등록 신청: 공개된 소개는 공개하는 동안 보관하고, 삭제를 요청하시면 바로 지워요. 신청서에 적은 연락 이메일과 접속 정보 해시는 검토가 끝나고 1년이 지나면 지워요.|||登録申請：公開した紹介は公開している間保管し、削除のご依頼があればすぐに削除します。申請書の連絡用メールとアクセス情報のハッシュは、確認が終わってから1年が過ぎると削除します。|||Registrations: published profiles are kept while they are public and deleted right away on request. The contact email and access hash on the application are deleted one year after review.
방문 분석과 광고 쿠키: Google Analytics와 Google AdSense가 정한 보관 기간을 따라요. 쿠키는 브라우저에서 언제든 지울 수 있어요.|||アクセス解析と広告Cookie：Google AnalyticsとGoogle AdSenseが定める保管期間に従います。Cookieはブラウザからいつでも削除できます。|||Analytics and ad cookies: these follow the retention periods set by Google Analytics and Google AdSense. You can delete cookies in your browser at any time.
다른 법률에서 보관하라고 정한 정보가 있으면 그 기간 동안만 따로 보관해요.|||他の法律で保管が義務付けられている情報がある場合は、その期間だけ別に保管します。|||If another law requires us to keep some information, we keep it separately only for that period.
어떻게 지우나요|||どう削除するのか|||How we delete it
보관 기간이 지난 정보는 매시간 도는 자동 정리 작업이 데이터베이스에서 지워요. 지운 정보는 되살릴 수 없어요. 종이 문서로는 개인정보를 받지 않아요.|||保管期間が過ぎた情報は、毎時動く自動整理処理がデータベースから削除します。削除した情報は復元できません。紙の書類では個人情報を受け取りません。|||Information past its retention period is removed from the database by an automatic cleanup that runs every hour. Deleted information cannot be recovered. We do not collect personal information on paper.
다른 곳에 주나요|||他の人に渡しますか|||Do we share it?
받은 개인정보를 다른 회사나 사람에게 팔거나 넘기지 않아요. 법률에 따라 수사기관 등이 정해진 절차로 요청하는 경우만 예외예요.|||受け取った個人情報を他の会社や人に売ったり渡したりしません。法律に基づき捜査機関などが定められた手続きで求める場合だけが例外です。|||We never sell or hand over your personal information to other companies or people. The only exception is when authorities request it through procedures set by law.
맡기는 일과 해외로 가는 정보|||委託と海外への移転|||Service providers and overseas transfers
VDébut은 아래 해외 서비스를 이용해 사이트를 운영해요. 사이트를 이용하는 순간 네트워크를 통해 정보가 전달돼요. 개인정보 보호법 제28조의8에 따라 이렇게 알려 드려요.|||VDébutは以下の海外サービスを使ってサイトを運営しています。サイトを利用した時点でネットワークを通じて情報が送られます。韓国の個人情報保護法第28条の8に基づきお知らせします。|||VDébut runs on the overseas services below. Information is sent over the network at the moment you use the site. We disclose this under Article 28-8 of Korea's Personal Information Protection Act.
Cloudflare, Inc. (미국): 사이트 운영과 데이터 저장을 맡고 있어요. 문의·등록 정보와 접속 정보가 전달되며, 위의 보관 기간 동안 보관돼요. 문의: privacy@cloudflare.com|||Cloudflare, Inc.（米国）：サイトの運営とデータ保存を担っています。お問い合わせ・登録情報とアクセス情報が送られ、上記の保管期間の間保管されます。問い合わせ先：privacy@cloudflare.com|||Cloudflare, Inc. (USA): runs the site and stores its data. Inquiry and registration information and access information are sent there and kept for the retention periods above. Contact: privacy@cloudflare.com
Google LLC (미국): 방문 분석(Google Analytics), 광고(Google AdSense), 글꼴(Google Fonts), 유튜브 영상 재생을 제공해요. 방문 기록, 기기·브라우저 정보, 쿠키, 접속 IP 주소가 전달되며, Google이 정한 기간 동안 보관돼요.|||Google LLC（米国）：アクセス解析（Google Analytics）、広告（Google AdSense）、フォント（Google Fonts）、YouTube動画の再生を提供しています。閲覧記録、端末・ブラウザの情報、Cookie、アクセスIPアドレスが送られ、Googleが定める期間保管されます。|||Google LLC (USA): provides analytics (Google Analytics), ads (Google AdSense), fonts (Google Fonts) and YouTube video playback. Visit records, device and browser information, cookies and IP addresses are sent there and kept for the periods Google sets.
해외 전달을 원하지 않으시면 브라우저에서 쿠키를 막거나 아래 광고 설정에서 맞춤 광고를 끌 수 있어요. 그래도 사이트는 그대로 쓸 수 있어요. 다만 사이트 운영(Cloudflare)은 거부하면 사이트를 열 수 없어요.|||海外への送信を望まない場合は、ブラウザでCookieをブロックするか、下の広告設定でパーソナライズ広告をオフにできます。それでもサイトはそのまま使えます。ただし、サイト運営（Cloudflare）を拒否するとサイトを開けません。|||If you do not want information sent overseas, you can block cookies in your browser or turn off personalized ads in the ad settings below, and the site will still work. Refusing the hosting service (Cloudflare), however, means the site cannot load.
쿠키와 맞춤 광고|||Cookieとパーソナライズ広告|||Cookies and personalized ads
쿠키는 사이트가 브라우저에 남기는 작은 기록이에요. VDébut은 방문 분석과 광고를 위해 쿠키를 써요. 소개 페이지에서 유튜브·치지직·SOOP 영상을 재생하면, 영상을 제공하는 각 플랫폼이 자체 쿠키를 쓸 수 있어요. 영상은 재생 버튼을 누르기 전에는 불러오지 않아요.|||Cookieは、サイトがブラウザに残す小さな記録です。VDébutはアクセス解析と広告のためにCookieを使います。紹介ページでYouTube・CHZZK・SOOPの動画を再生すると、動画を提供する各プラットフォームが独自のCookieを使うことがあります。動画は再生ボタンを押すまで読み込みません。|||A cookie is a small record a site leaves in your browser. VDébut uses cookies for analytics and ads. If you play a YouTube, CHZZK or SOOP video on a profile page, the platform providing the video may use its own cookies. Videos are not loaded until you press play.
VDébut은 Google AdSense로 광고를 보여 줄 수 있어요. Google을 포함한 제3자 광고 사업자는 쿠키를 사용해 이 사이트와 다른 사이트에 방문한 기록을 바탕으로 광고를 보여 줄 수 있어요. 이렇게 관심사에 맞춘 광고를 위해 방문 기록(행태정보)이 처리돼요.|||VDébutはGoogle AdSenseで広告を表示することがあります。Googleを含む第三者配信事業者は、Cookieを使用して、このサイトや他のサイトへの過去のアクセス情報に基づいて広告を配信することがあります。このように関心に合わせた広告のために閲覧記録（行動情報）が処理されます。|||VDébut may show ads through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this site and other sites. Your browsing history (behavioral information) is processed this way to show ads that match your interests.
맞춤 광고는 Google 광고 설정에서 끌 수 있고, 다른 광고 사업자의 맞춤 광고 쿠키는 aboutads.info에서 거부할 수 있어요. 끄면 관심사와 상관없는 일반 광고가 보여요.|||パーソナライズ広告はGoogleの広告設定でオフにでき、他の広告事業者のパーソナライズ広告Cookieはaboutads.infoで拒否できます。オフにすると、関心とは関係のない一般的な広告が表示されます。|||You can turn off personalized ads in Google's Ads Settings, and opt out of other vendors' personalized-ad cookies at aboutads.info. When turned off, you will see general ads unrelated to your interests.
쿠키를 아예 막으려면 브라우저 설정에서 할 수 있어요. 크롬: 설정 > 개인정보 보호 및 보안 > 서드파티 쿠키. 사파리: 설정 > 개인정보 보호 > 모든 쿠키 차단. 엣지: 설정 > 쿠키 및 사이트 권한.|||Cookieを完全にブロックしたい場合はブラウザの設定で行えます。Chrome：設定 > プライバシーとセキュリティ > サードパーティCookie。Safari：設定 > プライバシー > すべてのCookieをブロック。Edge：設定 > Cookieとサイトのアクセス許可。|||To block cookies entirely, use your browser settings. Chrome: Settings > Privacy and security > Third-party cookies. Safari: Settings > Privacy > Block all cookies. Edge: Settings > Cookies and site permissions.
14세 미만 이용자|||14歳未満の利用者|||Users under 14
VDébut은 14세 미만 어린이의 개인정보를 일부러 받지 않아요. 14세 미만이라면 보호자(법정대리인)와 함께 신청해 주세요. 보호자 동의 없이 받은 사실을 알게 되면 바로 지워요.|||VDébutは14歳未満の子どもの個人情報を意図して受け取りません。14歳未満の方は保護者（法定代理人）と一緒に申請してください。保護者の同意なしに受け取ったことが分かった場合はすぐに削除します。|||VDébut does not knowingly collect personal information from children under 14. If you are under 14, please apply together with a parent or legal guardian. If we learn we received information without a guardian's consent, we delete it right away.
내 정보는 내가 정해요|||自分の情報は自分で決められます|||You decide about your information
내 정보를 보여 달라고(열람), 고쳐 달라고(정정), 지워 달라고(삭제), 그만 쓰라고(처리정지) 언제든 요청할 수 있어요. 대리인을 통해서도 요청할 수 있어요.|||自分の情報の閲覧、訂正、削除、利用停止をいつでも求めることができます。代理人を通じて求めることもできます。|||You can ask at any time to see (access), fix (correct), delete or stop using (suspend processing) your information. You can also ask through a representative.
문의 화면이나 이메일로 요청해 주세요. 본인이 맞는지 확인한 뒤 10일 안에 처리 결과를 알려 드려요. 법률에 따라 요청을 들어드리기 어려운 경우에는 그 이유를 알려 드려요.|||お問い合わせ画面かメールでご依頼ください。ご本人であることを確認したうえで、10日以内に結果をお知らせします。法律によりお応えできない場合は、その理由をお知らせします。|||Send your request through the contact page or by email. After confirming it is you, we will tell you the result within 10 days. If the law prevents us from granting a request, we will tell you why.
정보를 지키는 방법|||情報を守る方法|||How we protect information
사이트와 주고받는 모든 정보는 암호화된 연결(HTTPS)로 전달돼요.|||サイトとやり取りするすべての情報は、暗号化された接続（HTTPS）で送られます。|||Everything exchanged with the site travels over an encrypted connection (HTTPS).
확인 키는 원래 값으로 되돌릴 수 없는 해시로, 접속 IP 주소는 그대로 두지 않고 해시 값으로 바꿔 저장해요.|||確認キーは元の値に戻せないハッシュで、アクセスIPアドレスはそのまま残さずハッシュ値に変えて保存します。|||Access keys are stored as hashes that cannot be turned back into the original, and IP addresses are never kept as is but stored as hashed values.
문의·신청 정보는 운영자만 로그인해서 볼 수 있고, 로그인은 8시간이 지나면 자동으로 끝나요.|||お問い合わせ・申請の情報は運営者だけがログインして見ることができ、ログインは8時間たつと自動的に終了します。|||Only the operator can log in to view inquiries and applications, and logins end automatically after 8 hours.
VDébut은 사업자 등록이 없는 개인이 운영하는 독립 서비스예요.|||VDébutは事業者登録のない個人が運営する独立したサービスです。|||VDébut is an independent service run by an individual without a business registration.
개인정보 보호책임자: VDébut 운영자 (이메일 ru_0120@naver.com). 개인정보에 관한 문의, 불만, 피해 구제 요청은 이 이메일이나 문의 화면으로 보내 주세요. 확인하는 대로 처리해 드려요.|||個人情報保護責任者：VDébut運営者（メール ru_0120@naver.com）。個人情報に関するお問い合わせ、苦情、被害救済のご依頼は、このメールかお問い合わせ画面からお送りください。確認しだい対応します。|||Privacy officer: VDébut operator (email ru_0120@naver.com). Please send questions, complaints or requests for remedies about personal information to this email or through the contact page. We will handle them as soon as we see them.
도움받을 수 있는 곳|||相談できる窓口|||Where to get help
VDébut의 답변이 만족스럽지 않거나 개인정보 침해로 도움이 필요하면 아래 기관에 문의할 수 있어요.|||VDébutの回答にご満足いただけない場合や、個人情報の侵害で助けが必要な場合は、以下の機関に相談できます（韓国の機関です）。|||If you are not satisfied with our answer or need help with a privacy violation, you can contact the Korean agencies below.
개인정보침해신고센터 (국번 없이 118) · 개인정보분쟁조정위원회 (1833-6972) · 대검찰청 (국번 없이 1301) · 경찰청 (국번 없이 182)|||個人情報侵害申告センター（118）・個人情報紛争調停委員会（1833-6972）・大検察庁（1301）・警察庁（182）|||Personal Information Infringement Report Center (118) · Personal Information Dispute Mediation Committee (1833-6972) · Supreme Prosecutors' Office (1301) · Korean National Police Agency (182)
개인정보침해신고센터|||個人情報侵害申告センター|||Personal Information Infringement Report Center
개인정보분쟁조정위원회|||個人情報紛争調停委員会|||Personal Information Dispute Mediation Committee
대검찰청|||大検察庁|||Supreme Prosecutors' Office
경찰청 사이버수사국|||警察庁サイバー捜査局|||Korean National Police Agency Cyber Bureau
바뀌면 알려 드려요|||変更があればお知らせします|||We'll tell you about changes
앞으로 이 방침이 바뀌면 시행 7일 전부터 이 페이지에 바뀐 내용을 알려 드려요.|||今後この方針を変更する場合は、施行の7日前からこのページで変更内容をお知らせします。|||If this policy changes in the future, we will post the changes on this page starting 7 days before they take effect.
이 개인정보처리방침은 2026년 11월 17일부터 시행해요. 이전 방침은 2026년 11월 12일부터 11월 16일까지 적용됐어요.|||このプライバシーポリシーは2026年11月17日から施行します。以前の方針は2026年11月12日から11月16日まで適用されました。|||This privacy policy takes effect on November 17, 2026. The previous policy applied from November 12 to November 16, 2026.
이 약관은요|||この規約について|||About these terms
VDébut을 이용하는 모든 분에게 적용되는 약속이에요. 회원가입 없이 누구나 쓸 수 있고, 사이트를 이용하면 이 약관에 동의한 것으로 봐요.|||VDébutを利用するすべての方に適用される約束です。会員登録なしで誰でも使え、サイトを利用するとこの規約に同意したものとみなします。|||These terms apply to everyone who uses VDébut. Anyone can use it without signing up, and using the site means you agree to these terms.
VDébut이 하는 일|||VDébutがしていること|||What VDébut does
버튜버 데뷔 일정을 모은 캘린더, 버튜버 소개, 치지직·SOOP 방송 통계, 데뷔·소개 등록과 문의 접수를 무료로 제공해요. 운영 비용을 위해 광고가 보일 수 있어요.|||VTuberのデビュー日程を集めたカレンダー、VTuberの紹介、CHZZK・SOOPの配信統計、デビュー・紹介の登録とお問い合わせの受付を無料で提供しています。運営費のために広告が表示されることがあります。|||We offer, free of charge, a calendar of VTuber debuts, VTuber profiles, CHZZK and SOOP broadcast statistics, and debut/profile registration and inquiries. Ads may be shown to cover running costs.
정보는 어디에서 가져오나요|||情報はどこから持ってくるのか|||Where our information comes from
데뷔 일정과 소개: 버튜버 본인, 소속사, 팬이 등록하고, 운영자가 공식 방송 채널과 데뷔 공지로 확인한 뒤 공개해요.|||デビュー日程と紹介：VTuber本人、事務所、ファンが登録し、運営者が公式の配信チャンネルとデビュー告知で確認してから公開します。|||Debut schedules and profiles: submitted by VTubers, agencies or fans, and published after the operator checks the official channel and debut announcement.
채널 정보: 채널 이름과 프로필 이미지는 치지직·SOOP 채널 페이지에, 팔로워 수는 치지직 채널 페이지에 누구나 볼 수 있게 공개된 정보를 가져와요. 영상은 유튜브·치지직·SOOP의 링크와 각 플랫폼의 재생 화면으로만 보여 드려요.|||チャンネル情報：チャンネル名とプロフィール画像はCHZZK・SOOPのチャンネルページで、フォロワー数はCHZZKのチャンネルページで誰でも見られるよう公開されている情報を取得しています。動画はYouTube・CHZZK・SOOPのリンクと各プラットフォームの再生画面でのみ表示します。|||Channel information: channel names and profile images come from public CHZZK and SOOP channel pages, and follower counts from public CHZZK channel pages. Videos are shown only as links and in each platform’s own player (YouTube, CHZZK, SOOP).
방송 통계: 치지직(네이버)과 SOOP 웹사이트에 누구나 볼 수 있게 공개된 라이브 방송 정보(방송 제목, 카테고리, 태그, 시청자 수 중 플랫폼이 공개하는 항목)를 10분마다 가져와 계산해요. 치지직은 시청자가 많은 순으로 상위 100개 방송을, SOOP은 VDébut에 등록된 채널의 방송을 모아요. 비공개 정보나 로그인이 필요한 정보는 가져오지 않아요.|||配信統計：CHZZK（NAVER）とSOOPのウェブサイトで誰でも見られるよう公開されているライブ配信の情報（配信タイトル、カテゴリー、タグ、視聴者数のうちプラットフォームが公開している項目）を10分ごとに取得して計算しています。CHZZKは視聴者数の多い順に上位100件の配信を、SOOPはVDébutに登録されたチャンネルの配信を集めます。非公開の情報やログインが必要な情報は取得しません。|||Broadcast statistics: every 10 minutes we take the live broadcast information anyone can see on the CHZZK (NAVER) and SOOP websites (stream title, category, tags and viewer count, as far as each platform publishes them) and calculate from it. For CHZZK we collect the top 100 broadcasts by viewers; for SOOP, broadcasts from channels registered on VDébut. We never take private information or anything that requires logging in.
VDébut은 네이버(치지직), SOOP, Google(YouTube)과 제휴하거나 승인받은 서비스가 아니에요. 각 플랫폼의 이름과 로고는 해당 회사의 상표예요.|||VDébutはNAVER（CHZZK）、SOOP、Google（YouTube）と提携したり承認を受けたりしたサービスではありません。各プラットフォームの名称とロゴは各社の商標です。|||VDébut is not affiliated with or endorsed by NAVER (CHZZK), SOOP or Google (YouTube). Each platform's name and logo are trademarks of their respective companies.
등록한 콘텐츠의 권리|||登録したコンテンツの権利|||Rights to content you register
등록한 소개글·이미지·영상의 권리는 등록한 분(또는 원래 권리자)에게 있어요. 등록하시면 VDébut이 이 콘텐츠를 사이트에 공개하고, 화면에 맞게 줄이거나 다른 언어로 번역해 보여 줄 수 있도록 허락하는 것으로 봐요.|||登録した紹介文・画像・動画の権利は、登録した方（または元の権利者）にあります。登録すると、VDébutがそのコンテンツをサイトで公開し、画面に合わせて短くしたり他の言語に翻訳したりして表示することを許可したものとみなします。|||Rights to the introductions, images and videos you register stay with you (or the original rights holder). By registering, you allow VDébut to publish that content on the site and to shorten or translate it to fit the page.
다른 사람의 이미지나 글을 등록하려면 사용 권한이 있어야 해요. 삭제를 요청하시면 확인 후 지워요.|||他の人の画像や文章を登録するには使用権限が必要です。削除のご依頼があれば、確認のうえ削除します。|||You need permission to register someone else's images or text. If you ask us to delete something, we will check and delete it.
등록 신청은 운영자가 검토한 뒤 공개해요. 사실이 아닌 정보, 사칭, 다른 사람의 권리를 침해하는 콘텐츠는 보완을 요청하거나, 공개하지 않거나, 지울 수 있어요.|||登録申請は運営者が確認してから公開します。事実ではない情報、なりすまし、他の人の権利を侵害するコンテンツは、補完をお願いしたり、公開しなかったり、削除したりすることがあります。|||The operator reviews every registration before publishing it. Untrue information, impersonation or content that infringes others' rights may be sent back for changes, left unpublished or deleted.
이런 행동은 안 돼요|||このような行為は禁止です|||What's not allowed
다른 사람이나 버튜버를 사칭하는 것, 사실이 아닌 정보를 등록하는 것, 다른 사람의 권리를 침해하는 것, 자동화 프로그램으로 대량 요청을 보내 서비스를 방해하는 것, 악성 코드를 올리는 것은 금지예요. 이런 경우 접수를 제한하거나 콘텐츠를 지울 수 있어요.|||他の人やVTuberになりすますこと、事実ではない情報を登録すること、他の人の権利を侵害すること、自動化プログラムで大量のリクエストを送りサービスを妨害すること、悪意のあるコードをアップロードすることは禁止です。その場合は受付を制限したり、コンテンツを削除したりすることがあります。|||Impersonating others or VTubers, registering untrue information, infringing others' rights, disrupting the service with automated bulk requests and uploading malicious code are not allowed. In those cases we may limit submissions or delete content.
권리 침해 신고와 임시 조치|||権利侵害の申告と一時措置|||Reporting rights violations and temporary measures
내 저작물이나 초상, 명예 등이 침해됐다면 문의 화면에서 '이미지·소개글 권리 침해'나 '사칭·채널 정보 오류'를 골라 신고해 주세요. 해당 페이지 주소와 권리자임을 확인할 수 있는 자료를 함께 보내 주세요.|||ご自身の著作物や肖像、名誉などが侵害された場合は、お問い合わせ画面で「画像・紹介文の権利侵害」または「なりすまし・チャンネル情報の誤り」を選んで申告してください。該当ページのURLと、権利者であることを確認できる資料を一緒にお送りください。|||If your work, likeness or reputation has been violated, report it on the contact page by choosing 'Image/text rights violation' or 'Impersonation/channel error'. Include the page address and something that shows you are the rights holder.
확인되면 지체 없이 지우거나 고쳐요. 권리 침해인지 판단하기 어렵거나 다툼이 있으면 최대 30일 동안 해당 콘텐츠를 잠시 내리는 임시 조치를 할 수 있어요(정보통신망법 제44조의2). 저작권 침해는 저작권법 제103조의 절차를 따라요. 조치한 사실은 신고한 분과 등록한 분에게 알려 드리고, 등록한 분은 다시 게시해 달라고 요청할 수 있어요.|||確認できればすぐに削除または修正します。権利侵害かどうかの判断が難しい場合や争いがある場合は、最大30日間そのコンテンツを一時的に非公開にする一時措置を行うことがあります（韓国の情報通信網法第44条の2）。著作権侵害は韓国の著作権法第103条の手続きに従います。措置の内容は申告した方と登録した方にお知らせし、登録した方は再掲載を求めることができます。|||Once confirmed, we delete or fix it without delay. If it is hard to judge or the parties disagree, we may temporarily take the content down for up to 30 days (Article 44-2 of Korea's Network Act). Copyright claims follow the procedure in Article 103 of Korea's Copyright Act. We inform both the reporter and the registrant, and the registrant may ask for the content to be reposted.
방송 일정은 바뀌거나 미뤄지거나 취소될 수 있어요. 최신 일정은 버튜버의 공지에서 함께 확인해 주세요.|||配信日程は変更・延期・中止されることがあります。最新の日程はVTuberの告知もあわせてご確認ください。|||Broadcast schedules can change, be postponed or be cancelled. Please also check the VTuber's own announcements for the latest schedule.
방송 통계는 참고 자료예요|||配信統計は参考資料です|||Broadcast statistics are for reference
방송 통계는 10분 간격으로 모은 공개 정보로 계산한 참고 자료예요. 수집 사이에 일어난 변화나 플랫폼이 공개하지 않는 정보는 반영되지 않아서, 플랫폼의 공식 수치와 다를 수 있어요.|||配信統計は10分間隔で集めた公開情報から計算した参考資料です。収集の間に起きた変化やプラットフォームが公開していない情報は反映されないため、プラットフォームの公式な数値と異なることがあります。|||Broadcast statistics are reference figures calculated from public information collected every 10 minutes. Changes between collections and information the platforms do not publish are not reflected, so figures may differ from the platforms' official numbers.
광고|||広告|||Ads
사이트에 Google AdSense 광고가 보일 수 있어요. 광고 내용과 광고에서 연결되는 상품·서비스는 광고주의 책임이에요. 돈을 받고 보여 주는 소개나 순서는 반드시 '광고'로 표시해요. 표시 없이 공개 여부나 순서를 바꾸지 않아요.|||サイトにはGoogle AdSenseの広告が表示されることがあります。広告の内容や広告からつながる商品・サービスは広告主の責任です。報酬を受けて表示する紹介や表示順には、必ず「広告」と表示します。表示なしに公開可否や表示順を変えることはありません。|||Google AdSense ads may appear on the site. Advertisers are responsible for their ads and the products or services they link to. Any profile or placement shown in exchange for payment is always labeled 'Ad'. We never change whether or in what order profiles are shown without that label.
VDébut은 방송 채널, 데뷔 공지, 영상 같은 외부 사이트로 연결해요. 외부 사이트의 내용과 운영은 그 사이트의 책임이에요.|||VDébutは配信チャンネル、デビュー告知、動画などの外部サイトにリンクしています。外部サイトの内容と運営はそのサイトの責任です。|||VDébut links to external sites such as broadcast channels, debut announcements and videos. Each external site is responsible for its own content and operation.
정확한 정보를 드리려고 노력하지만, 등록 정보와 통계가 언제나 완전하다고 보장하지는 못해요. 틀린 정보를 발견하면 문의 화면으로 알려 주세요. 확인 후 고칠게요. VDébut의 고의나 중대한 과실로 생긴 손해가 아니라면 VDébut은 책임지지 않아요.|||正確な情報をお届けするよう努めていますが、登録情報や統計が常に完全であることは保証できません。誤った情報を見つけたらお問い合わせ画面からお知らせください。確認して修正します。VDébutの故意または重大な過失による損害でない限り、VDébutは責任を負いません。|||We try hard to give accurate information, but we cannot guarantee that registered information and statistics are always complete. If you find an error, let us know through the contact page and we will check and fix it. VDébut is not liable for damages unless they result from its intent or gross negligence.
서비스 변경과 중단|||サービスの変更と終了|||Changes to and ending the service
기능은 운영 상황에 따라 바뀌거나 중단될 수 있어요. 서비스를 종료하게 되면 최소 30일 전에 사이트에 알려 드려요.|||機能は運営状況により変更・終了することがあります。サービスを終了する場合は、少なくとも30日前にサイトでお知らせします。|||Features may change or end depending on operations. If we ever end the service, we will announce it on the site at least 30 days in advance.
약관이 바뀔 때|||規約が変わるとき|||When these terms change
약관을 바꾸면 시행 7일 전부터 이 페이지에 바뀐 내용과 시행일을 알려 드려요. 이용하시는 분께 불리하게 바뀌는 경우에는 30일 전부터 알려 드려요.|||規約を変更する場合は、施行の7日前からこのページで変更内容と施行日をお知らせします。利用者に不利な変更の場合は30日前からお知らせします。|||If we change these terms, we will post the changes and the effective date on this page 7 days in advance, or 30 days in advance if the change is unfavorable to users.
분쟁 해결|||紛争の解決|||Resolving disputes
문제가 생기면 먼저 문의 화면으로 알려 주세요. 원만하게 해결하도록 노력할게요. 이 약관은 대한민국 법을 따르며, 소송이 필요한 경우 민사소송법에 따른 관할 법원에서 다뤄요.|||問題が起きたら、まずお問い合わせ画面からお知らせください。円満に解決できるよう努めます。この規約は大韓民国の法律に従い、訴訟が必要な場合は民事訴訟法に基づく管轄裁判所で扱います。|||If a problem comes up, please tell us through the contact page first and we will do our best to resolve it amicably. These terms are governed by the laws of the Republic of Korea, and any lawsuit will be handled by the competent court under the Civil Procedure Act.
이 이용약관은 2026년 11월 17일부터 시행해요.|||この利用規約は2026年11月17日から施行します。|||These terms take effect on November 17, 2026.
이런 걸 물어보실 수 있어요|||こんなことをお問い合わせいただけます|||What you can ask us about
데뷔 일정이나 소개가 틀렸을 때, 내 소개를 지우고 싶을 때, 등록 신청이 어떻게 됐는지 궁금할 때 알려 주세요. 사칭이나 채널 정보 오류, 이미지·소개글 권리 침해, 부적절한 콘텐츠 신고도 받아요. 이런 기능이 있으면 좋겠다는 제안도 반가워요.|||デビュー日程や紹介が間違っているとき、自分の紹介を削除したいとき、登録申請がどうなったか知りたいときにお知らせください。なりすましやチャンネル情報の誤り、画像・紹介文の権利侵害、不適切なコンテンツの報告も受け付けています。こんな機能があればというご提案も歓迎です。|||Let us know when a debut schedule or profile is wrong, when you want your profile removed, or when you want to know what happened to your registration. We also take reports of impersonation, channel errors, image or text rights issues and inappropriate content. Ideas for new features are welcome too.
보내는 방법|||送り方|||How to send it
문의 양식으로 보내면 비공개 확인 키를 드려요. 이 키로 접수 상태 확인 화면에서 답변을 볼 수 있어요. 양식이 불편하면 이메일로 보내셔도 괜찮아요.|||お問い合わせフォームで送ると非公開の確認キーをお渡しします。このキーで受付状況の確認画面から回答を見ることができます。フォームが使いにくければメールでも大丈夫です。|||Send it with the contact form and you’ll get a private access key. Use it on the request status page to see our reply. Email works too if the form is inconvenient.
이렇게 써 주시면 빨라요|||こう書いていただくと早く対応できます|||This helps us respond faster
고칠 페이지 주소와, 확인할 수 있는 공식 출처(방송국 공지, 공식 SNS 글 등)를 함께 적어 주세요. 신고에 필요 없는 개인정보는 적지 않으셔도 돼요.|||修正が必要なページのURLと、確認できる公式の出典（配信チャンネルの告知、公式SNSの投稿など）を一緒に書いてください。報告に必要のない個人情報は書かなくて大丈夫です。|||Include the address of the page to fix and an official source we can check (a channel notice, an official social media post, etc.). You don't need to include personal information the report doesn't need.
이렇게 처리해요|||このように対応します|||How we handle it
운영자가 공식 채널과 공지로 내용을 확인한 뒤 반영해요. 본인 확인이 필요하면 공식 채널로 확인하는 방법을 안내해 드려요. 결과는 확인 키 화면이나 답장 이메일로 알려 드려요.|||運営者が公式チャンネルと告知で内容を確認してから反映します。本人確認が必要な場合は、公式チャンネルで確認する方法をご案内します。結果は確認キーの画面か返信メールでお知らせします。|||The operator checks the details against official channels and announcements before making changes. If we need to confirm your identity, we'll explain how to do it through your official channel. We'll share the result on the access key page or by reply email.
누가 답하나요|||誰が答えるのか|||Who answers
VDébut은 개인이 운영하는 독립 서비스예요. 운영자가 직접 읽고 답해요. 이메일: ru_0120@naver.com|||VDébutは個人が運営する独立したサービスです。運営者が直接読んでお答えします。メール：ru_0120@naver.com|||VDébut is an independent service run by an individual. The operator reads and answers every message personally. Email: ru_0120@naver.com
새 버튜버의 데뷔 소식은 방송국 공지와 SNS에 흩어져 있어요. 그래서 팬은 첫 방송을 놓치기 쉽고, 신입 버튜버는 첫 시청자를 만나기 어려워요. 데뷔 일정과 소개를 한곳에 모아 이 첫 만남을 돕고 싶어서 만들었어요.|||新人VTuberのデビュー情報は、配信チャンネルの告知やSNSに散らばっています。そのためファンは初配信を見逃しやすく、新人VTuberは最初の視聴者に出会いにくいのです。デビュー日程と紹介を一か所に集めて、この最初の出会いを手助けしたくて作りました。|||News of new VTuber debuts is scattered across channel notices and social media. Fans easily miss first streams, and new VTubers struggle to meet their first viewers. We built VDébut to gather debut schedules and profiles in one place and help that first meeting happen.
데뷔 일정과 소개는 버튜버 본인, 소속사, 팬이 등록해 주세요. 운영자가 공식 방송 채널과 데뷔 공지를 직접 확인한 뒤 공개하고, 소개에는 공식 출처 링크를 함께 달아요.|||デビュー日程と紹介は、VTuber本人、事務所、ファンが登録してください。運営者が公式の配信チャンネルとデビュー告知を直接確認してから公開し、紹介には公式の出典リンクを添えます。|||Debut schedules and profiles are registered by VTubers, agencies and fans. The operator checks the official channel and debut announcement before publishing, and each profile links to its official sources.
채널 이름과 프로필 이미지는 치지직·SOOP 채널 페이지에, 팔로워 수는 치지직 채널 페이지에 공개된 정보를 가져와요.|||チャンネル名とプロフィール画像はCHZZK・SOOPのチャンネルページで、フォロワー数はCHZZKのチャンネルページで公開されている情報を取得しています。|||Channel names and profile images come from public CHZZK and SOOP channel pages, and follower counts from public CHZZK channel pages.
방송 통계는 치지직(네이버)과 SOOP 웹사이트에 공개된 라이브 방송 정보(방송 제목, 카테고리, 태그, 시청자 수)를 10분마다 모아 계산해요. 치지직은 시청자가 많은 순으로 상위 100개 방송을, SOOP은 VDébut에 등록된 채널의 방송을 모아요. 계산 방법은 방송 통계의 집계 기준 페이지에 자세히 적어 두었어요.|||配信統計は、CHZZK（NAVER）とSOOPのウェブサイトで公開されているライブ配信の情報（配信タイトル、カテゴリー、タグ、視聴者数）を10分ごとに集めて計算しています。CHZZKは視聴者数の多い順に上位100件の配信を、SOOPはVDébutに登録されたチャンネルの配信を集めます。計算方法は配信統計の集計基準ページに詳しく書いています。|||Broadcast statistics are calculated from the live broadcast information published on the CHZZK (NAVER) and SOOP websites (stream title, category, tags, viewer count), collected every 10 minutes. For CHZZK we collect the top 100 broadcasts by viewers; for SOOP, broadcasts from channels registered on VDébut. The method is explained in detail on the statistics methodology page.
VDébut은 치지직, SOOP, YouTube와 제휴한 서비스가 아니에요. 공개된 정보를 모아 보기 쉽게 정리하는 독립 서비스예요.|||VDébutはCHZZK、SOOP、YouTubeと提携したサービスではありません。公開されている情報を集めて見やすく整理する独立したサービスです。|||VDébut is not affiliated with CHZZK, SOOP or YouTube. It is an independent service that gathers public information and organizes it so it's easy to read.
공식 채널로 확인할 수 없는 정보, 사칭, 다른 사람의 권리를 침해하는 이미지나 글은 공개하지 않아요. 일정이 바뀌었거나 틀린 정보가 있으면 문의 화면으로 알려 주세요. 확인하고 바로 고칠게요.|||公式チャンネルで確認できない情報、なりすまし、他の人の権利を侵害する画像や文章は公開しません。日程が変わったり間違った情報があったりしたら、お問い合わせ画面からお知らせください。確認してすぐに修正します。|||We don't publish information that can't be confirmed through official channels, impersonation, or images and text that infringe others' rights. If a schedule changes or something is wrong, tell us through the contact page and we'll check and fix it right away.
누가 운영하나요|||誰が運営しているのか|||Who runs it
VDébut은 개인이 운영하는 독립 서비스예요. 운영 비용을 위해 광고가 보일 수 있어요. 돈을 받고 보여 주는 소개나 순서는 반드시 '광고'로 표시하고, 표시 없이 공개 여부나 순서를 바꾸지 않아요.|||VDébutは個人が運営する独立したサービスです。運営費のために広告が表示されることがあります。報酬を受けて表示する紹介や表示順には必ず「広告」と表示し、表示なしに公開可否や表示順を変えることはありません。|||VDébut is an independent service run by an individual. Ads may appear to cover running costs. Any profile or placement shown in exchange for payment is always labeled 'Ad', and we never change whether or in what order profiles are shown without that label.
4h 이상|||4h以上|||4h+
SOOP에서 데뷔 공지 보기|||SOOPでデビュー告知を見る|||See the debut notice on SOOP
X에 올리기|||Xに投稿|||Post on X
X에서 데뷔 공지 보기|||Xでデビュー告知を見る|||See the debut notice on X
YouTube에서 데뷔 공지 보기|||YouTubeでデビュー告知を見る|||See the debut notice on YouTube
{0} {1} 소속 {2} 버튜버예요.|||{0}は{1}所属の{2} VTuberです。|||{0} is a {2} VTuber with {1}.
{0} — 데뷔일·방송 기록 | VDébut|||{0} — デビュー日・配信記録 | VDébut|||{0} — debut date & stream record | VDébut
{0} 공식 홈페이지에서 데뷔 공지 보기|||{0}公式サイトでデビュー告知を見る|||See the debut notice on the {0} website
{0} 다시보기|||{0} アーカイブ|||{0} replay
{0} 데뷔 예정이에요|||{0}にデビュー予定です|||Debuting on {0}
{0} 방송 때 평소보다 {1}배 더 많이 봐요|||{0}の配信は普段の{1}倍見られています|||{0} streams draw {1}× the usual viewers
{0} 방송이 {1}보다 {2} 더 길고, 시청자도 {3}배 많아요.|||{0}の配信は{1}より{2}長く、視聴者も{3}倍です。|||{0} streams run {2} longer than {1} ones, with {3}× the viewers.
{0} 방송이 {1}보다 {2} 더 길어요.|||{0}の配信は{1}より{2}長いです。|||{0} streams run {2} longer than {1} ones.
{0} 방송이 {1}보다 {2} 더 길어요. 시청자는 {3}에 {4}배 많아요.|||{0}の配信は{1}より{2}長いです。視聴者は{3}に{4}倍多いです。|||{0} streams run {2} longer than {1} ones. Viewers are {4}× higher on {3}.
{0} 소개 페이지 공유하기|||{0}の紹介ページを共有|||Share {0}'s page
{0} 채널 가기|||{0}チャンネルへ|||Go to {0} channel
{0} 채널 미리 가기|||{0}チャンネルを先に見る|||Visit the {0} channel early
{0}~{1}시|||{0}〜{1}時|||{0}:00–{1}:00
{0}명이 보고 있어요|||{0}人が視聴中|||{0} watching now
{0}번 방송 · {1}시간 · 공개 방송 기록 기준|||{0}回配信 · {1}時間 · 公開配信記録より|||{0} streams · {1} h · from public stream records
{0}시간 {1}분 남았어요. 채널을 미리 팔로우해 두면 좋아요.|||あと{0}時間{1}分です。チャンネルを先にフォローしておきましょう。|||{0} h {1} min to go. Follow the channel ahead of time.
{0}에 첫 방송을 해요|||{0}に初配信です|||First stream on {0}
{0}에서 더 보기|||{0}でもっと見る|||More on {0}
{0}에서 방송 보기|||{0}で配信を見る|||Watch on {0}
{0}요일은 보통 쉬어요|||{0}曜日はたいてい休みです|||Usually off on {0}
{0}일 전|||{0}日前|||{0} days ago
{0}주|||{0}週目|||Week {0}
{0}주 전|||{0}週間前|||{0} weeks ago
가장 길게 쉰 기간|||最長の休み|||Longest break
공식 팬카페에서 데뷔 공지 보기|||公式ファンカフェでデビュー告知を見る|||See the debut notice on the fan cafe
공식 홈페이지에서 데뷔 공지 보기|||公式サイトでデビュー告知を見る|||See the debut notice on the official website
공유|||共有|||Share
관심 목록에 담아 두면 일정이 정해졌을 때 다시 찾기 쉬워요.|||お気に入りに入れておくと、日程が決まったときに見つけやすいです。|||Save it to find the date easily once it's set.
관심 목록에 담았어요. 데뷔 일정은 관심 목록에서 다시 볼 수 있어요.|||お気に入りに追加しました。デビュー日程はお気に入りから確認できます。|||Saved. You can find the debut date in your favorites.
데뷔 준비 중|||デビュー準備中|||Getting ready to debut
데뷔 후 열려요|||デビュー後に公開|||Opens after debut
데뷔까지 D-{0}|||デビューまでD-{0}|||D-{0} to debut
둘째 주|||2週目|||Week 2
등록 정보|||登録情報|||Registered info
링크 복사|||リンクをコピー|||Copy link
링크를 보내면 이름과 데뷔 정보가 담긴 카드로 보여요.|||リンクを送ると、名前とデビュー情報のカードで表示されます。|||Shared links show a card with the name and debut info.
링크를 복사하지 못했어요. 주소창의 주소를 복사해 주세요.|||リンクをコピーできませんでした。アドレスバーのURLをコピーしてください。|||Couldn't copy the link. Please copy it from the address bar.
링크를 복사했어요|||リンクをコピーしました|||Link copied
마지막 방송은 {0}였어요|||最後の配信は{0}でした|||Last stream: {0}
마지막으로 쉰 날|||最後の休み|||Last day off
방송 요약, 방송 패턴, 콘텐츠별 반응이 이곳에 차례로 보여요.|||配信まとめ・配信パターン・コンテンツ別の反応が順に表示されます。|||Stream summary, patterns and content reactions will appear here.
보통 {0}요일 {1}시쯤 방송해요.|||たいてい{0}曜日の{1}時ごろに配信します。|||Usually streams on {0} around {1}:00.
분|||分|||min
쉰 날|||休み|||Day off
시간대별 방송|||時間帯別の配信|||Streams by hour
시청자는 {0}에 {1}배 많아요.|||視聴者は{0}に{1}倍多いです。|||Viewers are {1}× higher on {0}.
안내|||お知らせ|||Note
어제|||昨日|||Yesterday
어제 {0}|||昨日 {0}|||yesterday {0}
영상으로 먼저 만나 보세요|||まずは動画で会ってみましょう|||Meet them on video first
오늘 {0}|||今日 {0}|||today {0}
오늘 {0}에 첫 방송을 해요|||今日{0}に初配信です|||First stream today at {0}
오늘 데뷔해요|||今日デビュー|||Debuting today
일 방송 / {0}일|||日配信 / {0}日|||days streamed / {0}
일정이나 소개가 바뀌었다면 알려 주세요. 공식 채널로 확인한 뒤 고칠게요.|||日程や紹介が変わったら教えてください。公式チャンネルで確認して直します。|||If the schedule or profile changed, let us know. We'll check official channels and fix it.
일째|||日目|||days
주 7일 중|||週7日のうち|||of 7 days
주 평균|||週平均|||weekly avg
주로 방송하는 때|||主な配信時間|||Usual stream time
주말|||週末|||weekends
주말 (토·일)|||週末(土・日)|||Weekends (Sat–Sun)
지금 방송 중|||配信中|||Live now
지금은 방송하지 않아요|||今は配信していません|||Not live now
진할수록 오래 방송했어요|||濃いほど長く配信|||Darker = longer
첫 만남 전에 미리 만나 보세요|||デビュー前に会ってみましょう|||Meet them before the debut
첫 방송|||初配信|||First stream
첫 방송이 끝나면 방송 기록이 쌓이기 시작해요.|||初配信が終わると配信記録がたまり始めます。|||Stream records start after the first stream.
최고 {0}명 · 30일|||最高{0}人 · 30日|||Peak {0} · 30 days
최근 30일|||直近30日|||Last 30 days
최근 4주|||直近4週|||Last 4 weeks
최근 4주 날짜별 방송 시간|||直近4週の日別配信時間|||Daily stream time, last 4 weeks
최근 4주 방송 달력|||直近4週の配信カレンダー|||Stream calendar, last 4 weeks
최근 7일 방송|||直近7日の配信|||Streams, last 7 days
최근 {0}일 동안 {1}번 방송했어요|||直近{0}日で{1}回配信しました|||{1} streams in the last {0} days
최근 {0}일은 {1}와 {2} 방송을 반반씩 했어요|||直近{0}日は{1}と{2}を半々で配信しました|||Last {0} days: half {1}, half {2}
최근 {0}일은 주로 {1} 방송을 했어요|||直近{0}日は主に{1}を配信しました|||Last {0} days: mostly {1}
최근 주|||直近の週|||Latest week
치지직에서 데뷔 공지 보기|||CHZZKでデビュー告知を見る|||See the debut notice on CHZZK
평일|||平日|||weekdays
평일 (월~금)|||平日(月〜金)|||Weekdays (Mon–Fri)
평일과 주말의 방송 길이와 시청자가 비슷해요.|||平日と週末の配信時間と視聴者は同じくらいです。|||Weekday and weekend streams are similar in length and viewers.
평일엔 주 {0}일, 주말엔 주 {1}일 방송해요|||平日は週{0}日、週末は週{1}日配信|||Streams {0} weekdays and {1} weekend days a week
프로필 정보 펼치기|||プロフィールを開く|||Show profile info
한 주에 쉬는 날|||週の休み|||Days off per week
채널 미리 보기|||チャンネルを見る|||Preview the channel
최근 4주 동안 평일엔 주 {0}일, 주말엔 주 {1}일 방송했어요.|||直近4週間、平日は週{0}日、週末は週{1}日配信しました。|||Over the last 4 weeks: {0} weekdays and {1} weekend days a week.
{0}요일은 보통 쉬었어요.|||{0}曜日はたいてい休みでした。|||Usually off on {0}.
데뷔 일정 조사 방법|||デビュー情報の調べ方|||How we find debut dates
X(구 트위터) 플랫폼별 타깃 검색 쿼리 및 해시태그 서치: 전체 공통 키워드와 플랫폼별 고유 해시태그(#치지직_데뷔, #SOOP_데뷔, #유튜브_데뷔, #트위치_데뷔)를 통해 스트리머가 직접 올린 데뷔 일정 공지 트윗을 수집합니다.|||X（旧Twitter）で共通のキーワードや各配信サービスのタグ（#치지직_데뷔、#SOOP_데뷔、#유튜브_데뷔、#트위치_데뷔）を検索し、配信者本人の告知を集めます。|||We search X (formerly Twitter) for announcements from creators using common keywords and platform tags such as #치지직_데뷔, #SOOP_데뷔, #유튜브_데뷔 and #트위치_데뷔.
스트리밍 플랫폼 내부 직접 서치: YouTube 라이브 대기방, 치지직 라운지 공지글, SOOP 방송국 주간 시간표, Twitch 스케줄러를 직접 확인하여 방송 시작 일시를 교차 확인합니다.|||YouTubeの待機枠、CHZZKのラウンジ、SOOPの週間予定表、Twitchのスケジュールで配信開始日時を照合します。|||We check start times against YouTube waiting rooms, CHZZK Lounge posts, SOOP weekly schedules and Twitch schedules.
사칭 및 허위 방지를 위한 양방향 링크 교차 검증: 소셜 계정과 방송국 채널 간의 상호 링크가 온전히 일치하는지 확인하여 허위 제보와 타인 사칭을 방지합니다.|||なりすましや誤った情報を防ぐため、SNSと配信チャンネルが互いにリンクされているかを確認します。|||To catch impersonation and false reports, we check that social accounts and streaming channels link back to each other.
비주얼 애셋 및 세부 일정 데이터 추출: 공식 포스터와 프로필 이미지를 확보하고 정확한 기준 시간대를 기록합니다.|||公式ポスターやプロフィール画像を確認し、配信日時とタイムゾーンを記録します。|||We collect official posters and profile images and record the start time and time zone.
데뷔 일정 제보하기|||デビュー情報を知らせる|||Submit a debut date
데뷔 일정 등록 방법|||デビュー予定の登録方法|||How to list a debut
경로 A. 운영 서치 기반 자동 등록: 정밀 서치로 확인된 공식 데뷔 일정을 큐에 적재하여 일정을 신속히 편성합니다.|||方法A　運営が公式情報を確認し、カレンダーへの登録を順次進めます。|||Option A. Our team finds and verifies official announcements, then queues the dates for the calendar.
경로 B. 버튜버 및 팬 직접 수동 제보: 버튜버 본인 또는 팬이 방송 플랫폼과 일정, 출처 링크를 간편하게 제출할 수 있습니다.|||方法B　VTuber本人やファンが配信サービス、日時、出典のリンクを直接送れます。|||Option B. Creators and fans can submit the platform, date, time and a link to the announcement.
운영진 육안 교차 검증 및 정식 발행: 모든 일정은 공지 원문과의 대조 검증을 거친 후 메인 캘린더와 알림 시스템에 정식 배포됩니다.|||運営が告知の原文と照合した後、カレンダーと通知に反映します。|||Our team checks each entry against the original announcement before publishing it on the calendar and enabling alerts.
데뷔 일정 등록하기|||デビュー予定を登録|||List a debut
버튜버 상세 프로필 등록|||VTuberのプロフィール登録|||Create a VTuber profile
공식 소개 등록 페이지 접속: 소개 등록 메뉴를 통해 나만의 프로필 페이지를 개설할 수 있습니다.|||プロフィール登録メニューから自分の紹介ページを作成できます。|||Open the profile registration page to create your own profile.
기본 프로필 정보 입력: 활동명과 캐릭터 이미지, 한 줄 소개와 소셜 링크를 입력해 신뢰를 높입니다.|||活動名、キャラクター画像、短い自己紹介、SNSのリンクを入力します。|||Add your creator name, character image, short bio and official social links.
주력 방송 콘텐츠 및 카테고리 태깅: 주력 장르를 태그로 지정하여 취향이 맞는 시청자 유입을 유도합니다.|||配信の主なジャンルをタグにすると、同じ趣味の視聴者に見つけてもらいやすくなります。|||Tag your main streaming categories so viewers with similar interests can find you.
티저 영상 및 대표 클립 연결: 첫 방송 전 쇼케이스 영상을 통해 매력을 각인시킵니다.|||初配信の前にティザーやおすすめのクリップで自分の魅力を伝えましょう。|||Share a teaser or a favorite clip to introduce yourself before your first stream.
버튜버 소개 등록하기|||VTuberのプロフィールを登録|||Create a VTuber profile
일정 변경 및 정보 수정|||日程変更と情報の訂正|||Change a date or correct information
일정 변동 사유 발생 시 문의 접수: 일정이 변경되면 문의 페이지를 통해 수정된 공지와 변경 일시를 신속히 접수할 수 있습니다.|||予定が変わったら、お問い合わせページから新しい日時と告知のリンクをお送りください。|||If your plans change, send the new date, time and updated announcement through the contact page.
운영진 확인 및 캘린더 즉시 업데이트: 공식 공지 원문을 확인한 후 캘린더 일정을 실시간으로 수정 반영합니다.|||運営が公式告知を確認し、カレンダーを更新します。|||Our team checks the official announcement and updates the calendar.
캘린더 저장 시청자를 위한 알림 안내: 개인 캘린더에 일정을 저장한 팬들을 위해 변경 사항을 명확히 고지합니다.|||個人のカレンダーに保存した方にも変更が伝わるよう、新しい日時を明記してください。|||Clearly announce the new date and time for viewers who saved the event to their calendars.
수정 및 변경 문의하기|||変更・訂正を依頼|||Request a correction
캘린더 및 알림 기능 활용|||カレンダーと通知の使い方|||Use the calendar and alerts
관심 버튜버 보관: 좋아하는 신입 스트리머를 관심 목록에 담아 첫 방송 소식을 지속적으로 챙길 수 있습니다.|||気になる新人VTuberをお気に入りに追加すると、初配信の情報をまとめて確認できます。|||Save new creators to your favorites to follow their debut plans.
스마트폰 캘린더 연동 및 알림 수신: 일정 파일을 다운로드하여 구글/애플 캘린더 알림을 간편하게 설정합니다.|||予定ファイルをダウンロードして、GoogleカレンダーやAppleカレンダーで通知を設定できます。|||Download the event file to set reminders in Google Calendar or Apple Calendar.
글로벌 타임존 자동 변환: 전 세계 어디서든 거주지 로컬 시각으로 데뷔 시간을 정확하게 파악합니다.|||世界のどこにいても、現地時間でデビュー日時を確認できます。|||See debut times in your local time zone wherever you are.
데뷔 캘린더 살펴보기|||デビューカレンダーを見る|||Explore the debut calendar
방송 통계 데이터 분석|||配信統計の読み方|||Understand streaming statistics
조회 기간 및 플랫폼 필터 설정: 플랫폼과 기간별 트렌드를 명확히 비교합니다.|||期間と配信サービスを選び、傾向を比較します。|||Select a date range and platform to compare trends.
방송 활동과 방송 시작 빈도 비교: 경쟁도와 신규 방송 시작 시점을 입체적으로 파악합니다.|||配信中のチャンネル数と新たに始まる配信の数を比較し、混み合う時間帯を調べます。|||Compare active channels and new stream starts to see when the schedule gets busy.
나만의 지속 가능한 방송 루틴 설계: 무리한 일정 대신 꾸준히 지속할 수 있는 나만의 방송 주기를 찾습니다.|||無理なく続けられる自分の配信ペースを見つけましょう。|||Choose a streaming routine you can maintain.
국가와 플랫폼 조건에 관계없이 시간이 확정된 모든 일정을 저장해요.|||国や配信サービスの絞り込みにかかわらず、開始時刻が確定したすべての予定を保存します。|||Save all events with confirmed start times, regardless of country or platform filters.
데뷔 예정|||デビュー予定|||Upcoming debut
위클리 스케줄|||今週の予定|||Weekly schedule
※ 방송 일정이 변경될 수 있으니 상세 소개 및 공식 공지를 확인해 주세요.|||※ 配信予定は変更される場合があります。プロフィールと公式告知をご確認ください。|||Schedules may change. Check the creator’s profile and official announcements.
전체 가이드|||ガイド一覧|||Full guide
신입 버튜버 데뷔 일정 조사부터 캘린더 등록, 상세 프로필 작성, 정보 수정 및 방송 통계 활용까지의 전체 프로세스를 안내합니다.|||新人VTuberのデビュー情報の調べ方から、予定の登録、プロフィールの作成、情報の訂正、配信統計の活用までを紹介します。|||Learn how we find debuts, how to list a date, create a profile, request changes and use streaming statistics.
X(트위터) 타깃 검색어 & 해시태그|||X（旧Twitter）の検索語とハッシュタグ|||Search terms and hashtags on X
플랫폼 내부 직접 서치 경로|||配信サービスでの確認方法|||Where to check on the platform
운영진 검증 원칙|||運営の確認方針|||How we verify information
경로 A|||方法A|||Option A
운영 서치 기반 자동 등록|||運営による自動登録|||Listings found by our team
1단계 정밀 서치를 통해 공식 공지와 대기방이 확인된 일정을 운영진이 데이터베이스에 1차 등록하며, 방송국 고유 ID 기준으로 중복을 방지하고 데뷔 일정 큐에 안전하게 적재합니다.|||運営が公式告知と待機枠を確認して予定を登録します。チャンネルIDで重複を防ぎ、順次カレンダーに掲載します。|||We record dates confirmed by an official announcement and a waiting room. We use channel IDs to prevent duplicates before queuing each listing.
경로 B|||方法B|||Option B
버튜버 및 팬 직접 수동 제보|||VTuber本人やファンからの情報提供|||Submissions from creators and fans
버튜버 본인 또는 데뷔를 응원하는 팬이 [데뷔 일정 등록] 페이지에서 방송 플랫폼, 채널 주소, 데뷔 예정 일시, 공식 공지 출처 링크를 직접 입력하여 신청합니다.|||「デビュー予定を登録」から、配信サービス、チャンネルURL、デビュー予定日時、公式告知のリンクを入力してください。|||On the debut registration page, enter the platform, channel URL, planned date and time, and a link to the official announcement.
참고사항|||補足|||Notes
실전 팁 & 주의사항|||ヒントと注意点|||Tips and reminders
등록된 버튜버 소개 보기|||登録済みのVTuberを見る|||Browse VTuber profiles
다가오는 데뷔 라인업|||まもなくデビュー|||Upcoming debuts
이번 주 등록 데뷔|||今週の登録デビュー|||Debuts listed this week
{0}월 전체 데뷔|||{0}月の全デビュー|||All debuts in month {0}
다가오는 데뷔 스포트라이트|||注目のデビュー予定|||Upcoming debut spotlight
{0} {1}|||{0} {1}|||{0} {1}
소개와 데뷔 일정을 확인할 수 있는 링크예요.|||プロフィールとデビュー予定を確認できるリンクです。|||This link opens the profile and debut schedule.
오늘 첫 방송!|||本日初配信！|||First stream today!
첫 데뷔 방송 예정 일시|||初配信の予定日時|||Scheduled debut time
캘린더 일정 저장 (.ics)|||カレンダーに保存（.ics）|||Save to calendar (.ics)
신규 버튜버의 첫 만남을 응원해 주세요.|||新人VTuberの初配信を応援しましょう。|||Cheer on a new VTuber’s first stream.
신규 버튜버|||新人VTuber|||New VTuber
공개 예정|||近日公開|||Coming soon
새로운 이야기의 첫 페이지를 함께 써내려가요.|||新しい物語の最初のページを一緒に作りましょう。|||Be part of the first chapter of a new story.
강조 포인트별 카드 시안 비교|||強調する内容別のカード比較|||Compare card layouts
시안 1: 일정·타이밍 강조|||案1　日程とタイミング|||Layout 1 · Schedule and timing
시안 2: 프로필·소개 강조|||案2　プロフィールと紹介|||Layout 2 · Profile and bio
시안 3: 세계관·크레딧 강조|||案3　世界観とクレジット|||Layout 3 · Lore and credits
/|||/|||/
활동명, 공식 그룹, 종족, 해시태그로 찾아보세요|||活動名、公式グループ、種族、ハッシュタグで検索|||Search by name, group, species or hashtag
검색어 지우기|||検索語を消去|||Clear search
{0} 플랫폼 필터|||{0}の配信サービス絞り込み|||{0} platform filter
활동명, 그룹, 종족으로 검색|||活動名、グループ、種族で検索|||Name, group or species
상세 필터|||詳細条件|||Filters
데뷔 임박순|||デビューが近い順|||Upcoming
버튜버|||VTuber|||VTubers
상세 탐색 조건|||詳細な絞り込み|||More filters
정렬 기준|||並べ替え|||Sort by
데뷔 임박순 (신인 우선)|||デビューが近い順（新人優先）|||Upcoming debuts first
최근 데뷔순|||デビューが新しい順|||Most recent debuts
이름 가나다순|||名前順|||Name A–Z
검색어나 탐색 조건을 바꿔서 다시 찾아보세요.|||検索語や絞り込み条件を変えてみてください。|||Try a different search or change your filters.
모든 조건 초기화|||すべての条件をリセット|||Reset all filters
🌟 이런 버튜버는 어떠세요?|||🌟 こちらのVTuberはいかがですか？|||🌟 You might also like these VTubers
치지직·SOOP·YouTube·Twitch 신입 버튜버의 데뷔 일정과 방송 소개를 한곳에 모아 첫 만남을 연결하는 VDébut 서비스 소개입니다.|||VDébutは、CHZZK、SOOP、YouTube、Twitchの新人VTuberのデビュー予定と配信紹介をまとめ、ファンとの出会いをつなぐサービスです。|||VDébut brings together debut schedules and introductions for new VTubers on CHZZK, SOOP, YouTube and Twitch so fans can discover their first streams.
VDébut의 데뷔 일정 변경, 버튜버 소개 수정·삭제, 권리 침해 및 부적절한 콘텐츠 신고를 관련 페이지 주소와 함께 접수해 주세요.|||VDébutのデビュー予定の変更、プロフィールの訂正・削除、権利侵害や不適切な内容の報告は、該当ページのURLを添えてお送りください。|||Send us the relevant page URL to update a debut date, correct or remove a profile, or report a rights violation or inappropriate content on VDébut.
조사 방법|||調査方法|||Research
VDébut 운영진이 웹상에서 다가오는 신규 버튜버의 첫 방송 일정을 발굴하고 검증하는 구체적 서치 프로세스|||VDébut運営が新人VTuberの初配信情報を探し、確認するまでの流れです。|||How the VDébut team finds and verifies upcoming first streams.
X(구 트위터) 플랫폼별 타깃 검색 쿼리 및 해시태그 서치: 전체 공통 키워드([해당 월] 데뷔, 데뷔 D-DAY, #버튜버_데뷔, #신입버튜버) 및 송출 플랫폼별 태그(#치지직_데뷔, #SOOP_데뷔, #유튜브_데뷔, #트위치_데뷔)를 검색하여 신규 데뷔 예고 트윗을 수집하고, 프로필 바이오의 데뷔 목표 시점을 정기 추적합니다.|||Xで「[해당 월] 데뷔」「데뷔 D-DAY」、#버튜버_데뷔、#신입버튜버 や配信先別のタグ（#치지직_데뷔、#SOOP_데뷔、#유튜브_데뷔、#트위치_데뷔）を検索し、プロフィールに記載された予定時期も定期的に確認します。|||We search X for terms like “[해당 월] 데뷔” and “데뷔 D-DAY”, general tags such as #버튜버_데뷔 and #신입버튜버, and platform tags like #치지직_데뷔, #SOOP_데뷔, #유튜브_데뷔 and #트위치_데뷔. We also check creator bios for updated debut dates.
스트리밍 플랫폼 내부 직접 서치: YouTube 실시간 스트리밍 대기방 및 최초 공개 필터, 치지직 루키 채널 라운지 공지사항, SOOP 버추얼 카테고리 신규 방송국 알림판 및 주간 시간표 이미지, Twitch 스케줄러 탭을 직접 탐색하여 예정 일시를 추출합니다.|||YouTubeのライブ待機枠やプレミア公開予定、CHZZKの新人チャンネルのラウンジ、SOOPのバーチャル配信者の掲示板や週間予定表、Twitchのスケジュールで日時を確認します。|||We check scheduled YouTube live streams and Premieres, CHZZK Lounge announcements, SOOP channel notices and weekly schedules, and the Schedule tab on Twitch.
사칭 및 허위 방지를 위한 양방향 링크 교차 검증: 소셜 프로필에 등록된 방송국 주소와 방송국 소개글의 소셜 링크가 상호 일치하는지 대조하여 타인 사칭, 허위 사칭, 도용 등록을 원천 차단합니다.|||なりすましや無断登録を防ぐため、SNSのプロフィールと配信チャンネルの紹介欄が互いに正しくリンクされているかを照合します。|||To prevent impersonation and unauthorized listings, we check that the social profile and streaming channel link back to each other.
비주얼 애셋 및 세부 일정 데이터 추출: 공식 데뷔 일정표 포스터 원본 이미지, 대표 캐릭터 프로필 일러스트, 확정된 시작 일시(기준 시간대 포함)를 추출하여 캘린더 등록 데이터로 정제합니다.|||公式の告知ポスター、キャラクターのプロフィール画像、確定した開始日時とタイムゾーンをカレンダー登録用に整理します。|||We prepare the official debut poster, character artwork and confirmed start time, including the time zone, for the calendar.
모든 수집 데이터는 출처 원문 링크가 보존되며, 사칭이나 허위 정보를 걸러내기 위해 운영진의 검증 절차를 필수로 거칩니다.|||すべての情報に出典のリンクを残し、運営がなりすましや誤情報がないか確認します。|||We keep the original source link for every entry and review it for impersonation and false information.
등록 방법|||登録方法|||Registration
수집된 일정과 이용자 제보가 캘린더에 편성되는 2가지 유입 경로|||運営が見つけた予定と、皆さんから寄せられた予定を掲載するまでの流れです。|||The two ways a debut gets listed on the calendar.
경로 A. 운영 서치 기반 자동 등록: 1단계 정밀 서치를 통해 공식 공지와 대기방이 확인된 일정을 운영진이 데이터베이스에 1차 등록하며, 방송국 고유 ID 기준으로 중복을 방지하고 데뷔 일정 큐에 안전하게 적재합니다.|||方法A　運営が公式告知と待機枠を確認して予定を登録し、チャンネルIDで重複を防いでから掲載待ちの一覧に追加します。|||Option A. Our team verifies announcements and waiting rooms, checks channel IDs for duplicates and queues confirmed dates for publication.
경로 B. 버튜버 및 팬 직접 수동 제보: 버튜버 본인 또는 데뷔를 응원하는 팬이 [데뷔 일정 등록] 페이지에서 방송 플랫폼(치지직/SOOP/YouTube/Twitch), 채널 주소, 데뷔 예정 일시, 공식 공지 출처 링크를 직접 입력하여 신청합니다.|||方法B　VTuber本人やファンが登録ページで配信先（CHZZK、SOOP、YouTube、Twitch）、チャンネルURL、予定日時、公式告知のリンクを入力します。|||Option B. Creators and fans can submit a CHZZK, SOOP, YouTube or Twitch channel URL, planned date and time, and an official announcement link.
운영진 육안 교차 검증 및 정식 발행: 자동 등록이든 수동 제보든 검증되지 않은 일정은 캘린더에 바로 노출되지 않으며, 운영진이 첨부된 출처 공지 원문을 직접 육안으로 확인하여 사칭과 허위 정보를 걸러낸 후 최종 승인 발행합니다.|||どちらの方法でも、運営が元の告知を確認し、なりすましや誤情報がないと判断した予定だけを公開します。|||For both methods, our team checks the original announcement for impersonation and false information before approving the listing.
날짜나 시작 시간이 아직 정해지지 않은 상태라도 등록 폼에서 [날짜/시간 미정] 상태를 선택해 사전 제보할 수 있습니다.|||日付や開始時刻が決まっていなくても、登録フォームで「日付未定」または「時間未定」を選んで送信できます。|||You can submit a debut before the date or time is confirmed. Select the corresponding “To be announced” option in the form.
데뷔 일정 등록 화면에서 플랫폼과 방송 시작 일시, 공지 링크를 입력하는 실제 화면|||配信先、開始日時、告知リンクを入力するデビュー予定登録画面|||Debut form showing the platform, start time and announcement link
세부 등록|||プロフィール登録|||Profile setup
일정이 등록된 버튜버가 시청자에게 매력을 전하는 상세 페이지 작성법|||デビュー予定を登録したら、自分の魅力が伝わるプロフィールを作りましょう。|||Once your debut is listed, create a profile that helps viewers get to know you.
공식 소개 등록 페이지 접속: 상단 메뉴 또는 캘린더 카드에서 [버튜버 소개 등록] 페이지로 이동합니다.|||上部メニューまたはカレンダーのカードからVTuberのプロフィール登録画面を開きます。|||Open the profile registration page from the top menu or a calendar card.
기본 프로필 정보 입력: 활동명(한글/영문), 사용 권한이 있는 대표 캐릭터 프로필 이미지, 한눈에 기억되는 시그니처 한 줄 소개, 공식 SNS 및 팬카페 링크를 입력합니다.|||活動名（韓国語・英語）、使用許可のあるキャラクター画像、短い自己紹介、公式SNSやファンコミュニティのリンクを入力します。|||Add your name in Korean and English, character art you have permission to use, a memorable one-line bio and links to official social accounts and fan communities.
주력 방송 콘텐츠 및 카테고리 태깅: 종합 게임, 노래, 저스트 채팅, 라디오, 그림/아트, ASMR 등 주력 방송 장르를 선택하여 팬들의 취향 필터에 노출되도록 설정합니다.|||ゲーム、歌、雑談、ラジオ、イラスト、ASMRなどのジャンルを選ぶと、視聴者が好みで絞り込んだときに見つけてもらえます。|||Choose categories such as variety gaming, singing, Just Chatting, radio, art or ASMR so viewers can find you through filters.
티저 영상 및 대표 클립 연결: 첫 방송 전에 시청자가 목소리와 Live2D/3D 비주얼을 미리 볼 수 있도록 유튜브 쇼케이스 영상 및 티저 클립 URL을 연동합니다.|||YouTubeの紹介動画やティザーをリンクすると、初配信の前に声やLive2D・3Dモデルを見てもらえます。|||Link to a YouTube showcase or teaser so viewers can hear your voice and see your Live2D or 3D model before your debut.
프로필 사진과 영상은 반드시 본인에게 사용 권한이 있는 자료로 준비해 주세요. 아직 확정되지 않은 세부 계획은 무리하게 작성하지 않아도 괜찮습니다.|||使用権のある画像や動画をご用意ください。まだ決まっていない内容は空欄で構いません。|||Only use images and videos you have permission to share. Leave unconfirmed details blank.
버튜버 소개 등록 폼에서 채널 링크와 활동명, 프로필 정보를 입력하는 실제 등록 화면|||チャンネルURL、活動名、プロフィール情報を入力する登録画面|||Profile form showing the channel link, creator name and profile details
수정 방법|||変更方法|||Corrections
방송 날짜 연기나 시간 변동이 발생했을 때 신속하게 갱신하는 절차|||配信の延期や開始時刻の変更をすばやく反映する手順です。|||How to update a postponed debut or a new start time.
일정 변동 사유 발생 시 문의 접수: 장비 세팅 지연, 모델링 수정, 건강 문제 등으로 데뷔가 연기된 경우 [문의하기] 페이지로 이동하여 활동명, 기존 주소, 변경된 일시, 수정된 공식 공지 링크를 제출합니다.|||機材の準備、モデルの調整、体調などで延期する場合は、お問い合わせから活動名、元のページのURL、新しい日時、変更告知のリンクをお送りください。|||If equipment delays, model changes or health issues affect your debut, send your name, the original page URL, new start time and updated announcement through the contact page.
운영진 확인 및 캘린더 즉시 업데이트: 접수된 수정 요청과 수정된 공지 원문을 운영진이 대조 확인한 후, VDébut 캘린더의 데뷔 날짜와 시간표를 즉시 최신 정보로 동기화 갱신합니다.|||運営が変更依頼と公式告知を照合し、VDébutカレンダーの日時を更新します。|||We check your request against the updated announcement and promptly change the date and time on the VDébut calendar.
캘린더 저장 시청자를 위한 알림 안내: 개인 캘린더(구글/애플)로 일정을 내려받은 시청자가 헛걸음하지 않도록, 변경된 날짜와 시간을 확인할 수 있도록 공지 확인을 안내합니다.|||GoogleやAppleのカレンダーに保存した視聴者にも、新しい日時を公式告知で確認するようお知らせください。|||Remind viewers who saved the event in Google or Apple Calendar to check the updated announcement for the new date and time.
저장된 일정은 자동 동기화 구독이 아니므로, 일정 변경 공지가 확인되면 개인 캘린더의 날짜와 시간도 직접 수정해 주셔야 합니다.|||保存した予定は自動で同期されません。変更があった場合はご自分のカレンダーも更新してください。|||Saved events do not sync automatically. Update your own calendar if the date or time changes.
캘린더 활용|||カレンダーの活用|||Calendar tools
시청자가 좋아하는 신입 버튜버의 첫 방송을 놓치지 않도록 돕는 팬 편의 기능|||お気に入りの新人VTuberの初配信を見逃さないための機能です。|||Tools to help you catch a favorite creator’s first stream.
관심 버튜버 보관 (하트 버튼): 마음에 드는 소개 카드의 하트 버튼을 누르면 브라우저 관심 목록에 안전하게 보관되며, 상단 헤더의 하트 아이콘을 통해 언제든지 모아볼 수 있습니다.|||紹介カードのハートを押すと、このブラウザのお気に入りに保存されます。上部のハートから一覧を確認できます。|||Tap the heart on a profile card to save it in this browser. Use the heart at the top to see your favorites.
스마트폰 캘린더 연동 및 방송 알림 수신: 데뷔 카드에서 [알림 저장] 또는 [.ics 다운로드] 버튼을 눌러 구글/애플 캘린더 앱에 일정을 자동 등록하고, 방송 시작 10분 전 푸시 알림을 받습니다.|||デビューカードで通知の保存または.icsのダウンロードを選び、GoogleやAppleのカレンダーに追加すると、開始10分前の通知を設定できます。|||Choose the reminder or .ics download on a debut card and add the event to Google or Apple Calendar for a reminder 10 minutes before the stream.
글로벌 타임존 자동 변환: 해외 거주 시청자 및 글로벌 버튜버 방송을 시청자의 PC/스마트폰 현지 시각으로 자동 변환하며, 캘린더 상단 시간대 드롭다운을 통해 자유롭게 기준 시각을 변경할 수 있습니다.|||配信時刻はパソコンやスマートフォンの現地時間に変換されます。カレンダー上部のメニューで別のタイムゾーンも選べます。|||Times adapt to your computer or phone’s time zone. You can also choose another time zone at the top of the calendar.
관심 목록은 현재 사용하는 웹 브라우저의 로컬 스토리지에 안전하게 보관되므로, 다른 기기나 브라우저에서는 별도로 저장해 주셔야 합니다.|||お気に入りはお使いのブラウザに保存されます。別の端末やブラウザではあらためて保存してください。|||Favorites are stored in this browser. Save them again if you switch browsers or devices.
실제 데뷔 카드에서 하트를 눌러 관심 목록에 보관하고 캘린더 알림 일정을 다운로드하는 화면|||デビューカードでお気に入りに追加し、カレンダー用の予定をダウンロードする画面|||Debut card with the favorite button and calendar download
데이터 분석|||データ分析|||Data analysis
플랫폼별 누적 데이터를 바탕으로 나만의 최적 방송 전략 수립|||配信サービスごとの過去のデータを参考に、自分に合う配信計画を立てましょう。|||Use historical data from each platform to plan your streams.
조회 기간 및 플랫폼 필터 설정: [방송 통계] 메뉴로 이동하여 분석할 기간(최근 7일/30일)과 플랫폼(치지직, SOOP)을 선택합니다.|||「配信統計」で期間（過去7日間または30日間）と配信サービス（CHZZKまたはSOOP）を選びます。|||Open streaming statistics and select the last 7 or 30 days and a platform, CHZZK or SOOP.
방송 활동(경쟁도)과 방송 시작 빈도 비교: 시간대별 평균 방송 채널 수(동시간대 경쟁 강도)와 새롭게 시작되는 방송 횟수를 교차 분석하여 신규 시청자 유입률이 높은 시간대를 발굴합니다.|||時間帯ごとの平均配信チャンネル数と新しく始まる配信数を比較し、新しい視聴者に出会えそうな時間を探します。|||Compare the average number of active channels with new stream starts by time of day to explore when you might reach new viewers.
나만의 지속 가능한 방송 루틴 설계: 단순히 경쟁이 적은 시간대만 고르기보다, 스트리머 본인의 컨디션과 콘텐츠 준비 시간에 맞춰 꾸준히 이어갈 수 있는 정기 방송 루틴을 수립합니다.|||混雑度だけで決めず、体調や準備時間も考えて、無理なく続けられる配信ペースを選びましょう。|||Consider your energy and preparation time as well as competition when choosing a schedule you can keep.
방송 통계의 모든 지표는 한국 시간(KST)을 기준으로 집계되며, 시간대별 그리드 칸을 클릭하면 세부 방송 이력을 확인할 수 있습니다.|||配信統計は韓国標準時（KST）で集計します。時間帯のマスを選ぶと配信履歴を確認できます。|||Statistics use Korea Standard Time (KST). Select a time slot in the grid to see stream history.
플랫폼별 실시간 순위와 요일·시간대별 방송 데이터를 조회하는 실제 방송 통계 화면|||配信サービス別のリアルタイム順位と曜日・時間帯別の配信データを表示する画面|||Streaming statistics showing live rankings by platform and activity by day and hour
치지직 (CHZZK)|||CHZZK|||CHZZK
치지직 루키 채널 및 방송국 라운지(게시판) 공지사항의 첫 방송 안내문 및 일정표 이미지 직접 서치|||新人チャンネルのラウンジや掲示板で初配信の告知や予定表の画像を確認します。|||Check new CHZZK channels and Lounge posts for first-stream announcements and schedule images.
SOOP (숲)|||SOOP|||SOOP
버추얼 카테고리 신규 방송국 및 크루/클럽 알림판에 등록된 첫 방송 공지글과 주간 시간표 이미지 직접 서치|||バーチャルカテゴリーの新規チャンネルやクルー・クラブの掲示板で初配信の告知や週間予定表を確認します。|||Check new virtual creator channels and crew or club boards for debut announcements and weekly schedules.
YouTube (유튜브)|||YouTube|||YouTube
유튜브 검색 필터(실시간 대기방 및 최초 공개 예정)를 활용해 사전에 생성된 라이브 대기실의 공식 예정 일시 추출|||ライブ配信やプレミア公開の絞り込みを使い、待機ページに記載された開始予定日時を確認します。|||Use live and upcoming Premiere filters to find the official start time on the waiting page.
Twitch (트위치)|||Twitch|||Twitch
버추얼 스트리머 카테고리 태그 및 채널 스케줄러(Schedule) 탭에 등록된 첫 방송 예정 일시 직접 서치|||バーチャル配信者のタグやチャンネルのスケジュールタブで初配信の日時を確認します。|||Check VTuber tags and the channel’s Schedule tab for the planned debut time.
새해 복 많이 받으세요!!|||あけましておめでとうございます!!|||Happy New Year!!
신년 데뷔 버튜버|||新年デビューのVTuber|||New Year VTuber debuts
`.trim().split('\n');

export const PORTAL_TRANSLATIONS: Record<string, readonly [string, string]> = { ...PROFILE_CONTENT_TRANSLATIONS, ...Object.fromEntries(rows.map((row) => {
  const [key, ja, en] = row.split('|||').map((value) => value.replace(/\\n/g, '\n'));
  return [key, [ja, en] as const];
})) };

registerPortalTranslations(PORTAL_TRANSLATIONS);

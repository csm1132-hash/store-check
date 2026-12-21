// tools/build-data.py가 만든 파일. 직접 고치지 말고 CSV를 고친 뒤 다시 실행.
window.CHECK_ITEMS = [
{
"code": "FH01",
"area": "식품위생",
"title": "조리원 위생모 · 마스크 착용",
"method": "근무자 전원 육안 확인",
"points": 3,
"critical": false,
"photo": false
},
{
"code": "FH02",
"area": "식품위생",
"title": "손 세척대 비누 · 종이타월 비치",
"method": "세척대 2곳 이상 확인",
"points": 3,
"critical": false,
"photo": false
},
{
"code": "FH03",
"area": "식품위생",
"title": "조리 도구 용도별 색상 구분 사용",
"method": "도마 · 칼 색상과 사용처 대조",
"points": 3,
"critical": true,
"photo": false
},
{
"code": "FH04",
"area": "식품위생",
"title": "행주 · 수세미 교체 주기 준수",
"method": "교체 기록지 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "FH05",
"area": "식품위생",
"title": "조리대 · 싱크대 청결",
"method": "작업대 표면 · 배수구 확인",
"points": 3,
"critical": false,
"photo": true
},
{
"code": "FH06",
"area": "식품위생",
"title": "해충 방제 기록 30일 이내",
"method": "방제 업체 확인서 날짜 확인",
"points": 3,
"critical": true,
"photo": false
},
{
"code": "FH07",
"area": "식품위생",
"title": "음식물 쓰레기통 뚜껑 · 청결",
"method": "주방 · 홀 쓰레기통 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "FH08",
"area": "식품위생",
"title": "개인 위생 점검표 작성",
"method": "당일 점검표 서명 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "ST01",
"area": "보관 · 유통기한",
"title": "냉장고 온도 0~5℃ 유지",
"method": "내부 온도계 판독",
"points": 4,
"critical": true,
"photo": true
},
{
"code": "ST02",
"area": "보관 · 유통기한",
"title": "냉동고 온도 -18℃ 이하",
"method": "내부 온도계 판독",
"points": 4,
"critical": true,
"photo": true
},
{
"code": "ST03",
"area": "보관 · 유통기한",
"title": "유통기한 경과 식재료 없음",
"method": "냉장 · 냉동 · 상온 전수 확인",
"points": 5,
"critical": true,
"photo": true
},
{
"code": "ST04",
"area": "보관 · 유통기한",
"title": "개봉 식재료 개봉일자 표시",
"method": "개봉품 라벨 확인",
"points": 3,
"critical": false,
"photo": true
},
{
"code": "ST05",
"area": "보관 · 유통기한",
"title": "선입선출 진열",
"method": "유통기한 빠른 순 앞쪽 배치 확인",
"points": 3,
"critical": false,
"photo": false
},
{
"code": "ST06",
"area": "보관 · 유통기한",
"title": "바닥 직적재 금지(15cm 이상 이격)",
"method": "창고 · 워크인 확인",
"points": 2,
"critical": false,
"photo": true
},
{
"code": "ST07",
"area": "보관 · 유통기한",
"title": "원산지 표시판 게시",
"method": "카운터 · 메뉴판 확인",
"points": 3,
"critical": false,
"photo": true
},
{
"code": "ST08",
"area": "보관 · 유통기한",
"title": "해동 식재료 냉장 해동",
"method": "상온 해동 여부 확인",
"points": 3,
"critical": false,
"photo": false
},
{
"code": "FA01",
"area": "시설 · 설비",
"title": "커피머신 일일 세척 기록",
"method": "세척 기록지 확인",
"points": 3,
"critical": false,
"photo": false
},
{
"code": "FA02",
"area": "시설 · 설비",
"title": "제빙기 내부 청결",
"method": "내부 벽면 · 스쿱 보관 확인",
"points": 4,
"critical": true,
"photo": true
},
{
"code": "FA03",
"area": "시설 · 설비",
"title": "정수 필터 교체 주기 준수",
"method": "필터 교체 라벨 날짜 확인",
"points": 3,
"critical": false,
"photo": true
},
{
"code": "FA04",
"area": "시설 · 설비",
"title": "후드 · 덕트 기름때 없음",
"method": "후드 필터 육안 확인",
"points": 3,
"critical": false,
"photo": true
},
{
"code": "FA05",
"area": "시설 · 설비",
"title": "매장 조명 고장 없음",
"method": "홀 · 주방 조명 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "FA06",
"area": "시설 · 설비",
"title": "화장실 청결 · 소모품 비치",
"method": "화장지 · 세정제 · 바닥 확인",
"points": 3,
"critical": false,
"photo": true
},
{
"code": "FA07",
"area": "시설 · 설비",
"title": "냉난방기 필터 청결",
"method": "필터 먼지 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "SA01",
"area": "안전",
"title": "소화기 비치 · 압력 정상",
"method": "압력계 바늘 녹색 구간 확인",
"points": 4,
"critical": true,
"photo": true
},
{
"code": "SA02",
"area": "안전",
"title": "비상구 · 통로 적치물 없음",
"method": "비상구 앞 1m 확인",
"points": 4,
"critical": true,
"photo": true
},
{
"code": "SA03",
"area": "안전",
"title": "가스 밸브 · 누설 경보기 정상",
"method": "경보기 시험 단추 작동",
"points": 4,
"critical": true,
"photo": false
},
{
"code": "SA04",
"area": "안전",
"title": "멀티탭 과부하 · 배선 노출 없음",
"method": "주방 콘센트 확인",
"points": 3,
"critical": false,
"photo": true
},
{
"code": "SA05",
"area": "안전",
"title": "미끄럼 주의 표시 · 매트",
"method": "주방 출입구 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "SA06",
"area": "안전",
"title": "응급 키트 비치",
"method": "내용물 유효기간 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "CS01",
"area": "고객 서비스",
"title": "메뉴판 가격 표시 일치",
"method": "POS 가격과 대조",
"points": 3,
"critical": false,
"photo": true
},
{
"code": "CS02",
"area": "고객 서비스",
"title": "알레르기 유발 성분 안내",
"method": "안내문 게시 확인",
"points": 3,
"critical": true,
"photo": true
},
{
"code": "CS03",
"area": "고객 서비스",
"title": "직원 복장 · 명찰",
"method": "근무자 전원 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "CS04",
"area": "고객 서비스",
"title": "외관 · 간판 청결",
"method": "출입구 · 간판 확인",
"points": 2,
"critical": false,
"photo": true
},
{
"code": "CS05",
"area": "고객 서비스",
"title": "테이블 · 좌석 청결",
"method": "홀 좌석 무작위 5곳 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "CS06",
"area": "고객 서비스",
"title": "현금영수증 발행 안내",
"method": "카운터 안내문 확인",
"points": 2,
"critical": false,
"photo": false
},
{
"code": "CS07",
"area": "고객 서비스",
"title": "고객 불만 처리 대장 비치",
"method": "최근 기록 확인",
"points": 2,
"critical": false,
"photo": false
}
];
window.STORES = [
{
"code": "ND-1001",
"name": "누리담 잠실점",
"region": "서울동부",
"type": "직영",
"sv": "한도윤"
},
{
"code": "ND-1003",
"name": "누리담 건대입구점",
"region": "서울동부",
"type": "직영",
"sv": "한도윤"
},
{
"code": "ND-1004",
"name": "누리담 건대입구2호점",
"region": "서울동부",
"type": "가맹",
"sv": "한도윤"
},
{
"code": "ND-1005",
"name": "누리담 왕십리점",
"region": "서울동부",
"type": "가맹",
"sv": "한도윤"
},
{
"code": "ND-1006",
"name": "누리담 천호점",
"region": "서울동부",
"type": "가맹",
"sv": "한도윤"
},
{
"code": "ND-1007",
"name": "누리담 천호역점",
"region": "서울동부",
"type": "직영",
"sv": "한도윤"
},
{
"code": "ND-1008",
"name": "누리담 성수점",
"region": "서울동부",
"type": "가맹",
"sv": "한도윤"
},
{
"code": "ND-1011",
"name": "누리담 노원점",
"region": "서울동부",
"type": "가맹",
"sv": "한도윤"
},
{
"code": "ND-1012",
"name": "누리담 수유점",
"region": "서울동부",
"type": "가맹",
"sv": "한도윤"
},
{
"code": "ND-1013",
"name": "누리담 창동점",
"region": "서울동부",
"type": "가맹",
"sv": "한도윤"
},
{
"code": "ND-1014",
"name": "누리담 창동2호점",
"region": "서울동부",
"type": "가맹",
"sv": "한도윤"
},
{
"code": "ND-1015",
"name": "누리담 합정점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1016",
"name": "누리담 합정2호점",
"region": "서울서부",
"type": "직영",
"sv": "서지민"
},
{
"code": "ND-1018",
"name": "누리담 연남점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1020",
"name": "누리담 연남2호점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1023",
"name": "누리담 연남역점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1025",
"name": "누리담 목동점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1027",
"name": "누리담 목동역점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1030",
"name": "누리담 신림점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1031",
"name": "누리담 신림2호점",
"region": "서울서부",
"type": "직영",
"sv": "서지민"
},
{
"code": "ND-1033",
"name": "누리담 여의도점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1034",
"name": "누리담 영등포점",
"region": "서울서부",
"type": "직영",
"sv": "서지민"
},
{
"code": "ND-1037",
"name": "누리담 영등포2호점",
"region": "서울서부",
"type": "직영",
"sv": "서지민"
},
{
"code": "ND-1038",
"name": "누리담 마곡점",
"region": "서울서부",
"type": "직영",
"sv": "서지민"
},
{
"code": "ND-1040",
"name": "누리담 홍대입구점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1041",
"name": "누리담 홍대입구2호점",
"region": "서울서부",
"type": "가맹",
"sv": "서지민"
},
{
"code": "ND-1044",
"name": "누리담 역삼점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1047",
"name": "누리담 역삼2호점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1050",
"name": "누리담 선릉점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1052",
"name": "누리담 양재점",
"region": "서울남부",
"type": "직영",
"sv": "강태윤"
},
{
"code": "ND-1053",
"name": "누리담 사당점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1055",
"name": "누리담 사당2호점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1056",
"name": "누리담 교대점",
"region": "서울남부",
"type": "직영",
"sv": "강태윤"
},
{
"code": "ND-1059",
"name": "누리담 교대2호점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1060",
"name": "누리담 방배점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1063",
"name": "누리담 방배역점",
"region": "서울남부",
"type": "직영",
"sv": "강태윤"
},
{
"code": "ND-1065",
"name": "누리담 가산점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1067",
"name": "누리담 가산2호점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1070",
"name": "누리담 구로디지털점",
"region": "서울남부",
"type": "가맹",
"sv": "강태윤"
},
{
"code": "ND-1073",
"name": "누리담 구로디지털역점",
"region": "서울남부",
"type": "직영",
"sv": "강태윤"
},
{
"code": "ND-1074",
"name": "누리담 판교점",
"region": "경기남부",
"type": "직영",
"sv": "오하은"
},
{
"code": "ND-1075",
"name": "누리담 판교2호점",
"region": "경기남부",
"type": "직영",
"sv": "오하은"
},
{
"code": "ND-1077",
"name": "누리담 분당정자점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1078",
"name": "누리담 분당정자2호점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1081",
"name": "누리담 수원역점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1084",
"name": "누리담 수원역2호점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1087",
"name": "누리담 수원역역점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1090",
"name": "누리담 광교점",
"region": "경기남부",
"type": "직영",
"sv": "오하은"
},
{
"code": "ND-1092",
"name": "누리담 광교2호점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1095",
"name": "누리담 광교역점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1096",
"name": "누리담 동탄점",
"region": "경기남부",
"type": "직영",
"sv": "오하은"
},
{
"code": "ND-1097",
"name": "누리담 동탄2호점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1100",
"name": "누리담 평택점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1103",
"name": "누리담 평택2호점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1106",
"name": "누리담 안산중앙점",
"region": "경기남부",
"type": "직영",
"sv": "오하은"
},
{
"code": "ND-1107",
"name": "누리담 안산중앙2호점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1109",
"name": "누리담 용인수지점",
"region": "경기남부",
"type": "직영",
"sv": "오하은"
},
{
"code": "ND-1110",
"name": "누리담 용인수지2호점",
"region": "경기남부",
"type": "가맹",
"sv": "오하은"
},
{
"code": "ND-1113",
"name": "누리담 용인수지역점",
"region": "경기남부",
"type": "직영",
"sv": "오하은"
},
{
"code": "ND-1114",
"name": "누리담 일산점",
"region": "경기북부",
"type": "직영",
"sv": "임재원"
},
{
"code": "ND-1115",
"name": "누리담 일산2호점",
"region": "경기북부",
"type": "가맹",
"sv": "임재원"
},
{
"code": "ND-1116",
"name": "누리담 파주운정점",
"region": "경기북부",
"type": "가맹",
"sv": "임재원"
},
{
"code": "ND-1118",
"name": "누리담 의정부점",
"region": "경기북부",
"type": "직영",
"sv": "임재원"
},
{
"code": "ND-1119",
"name": "누리담 의정부역점",
"region": "경기북부",
"type": "가맹",
"sv": "임재원"
},
{
"code": "ND-1121",
"name": "누리담 남양주점",
"region": "경기북부",
"type": "가맹",
"sv": "임재원"
},
{
"code": "ND-1124",
"name": "누리담 남양주2호점",
"region": "경기북부",
"type": "직영",
"sv": "임재원"
},
{
"code": "ND-1126",
"name": "누리담 구리점",
"region": "경기북부",
"type": "직영",
"sv": "임재원"
},
{
"code": "ND-1127",
"name": "누리담 김포점",
"region": "경기북부",
"type": "직영",
"sv": "임재원"
},
{
"code": "ND-1128",
"name": "누리담 김포2호점",
"region": "경기북부",
"type": "직영",
"sv": "임재원"
},
{
"code": "ND-1129",
"name": "누리담 고양삼송점",
"region": "경기북부",
"type": "직영",
"sv": "임재원"
},
{
"code": "ND-1132",
"name": "누리담 고양삼송역점",
"region": "경기북부",
"type": "가맹",
"sv": "임재원"
},
{
"code": "ND-1134",
"name": "누리담 송도점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1137",
"name": "누리담 송도2호점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1140",
"name": "누리담 송도역점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1141",
"name": "누리담 부평점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1144",
"name": "누리담 부평역점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1147",
"name": "누리담 청라점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1150",
"name": "누리담 청라역점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1153",
"name": "누리담 구월점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1155",
"name": "누리담 구월2호점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1157",
"name": "누리담 계양점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1158",
"name": "누리담 계양2호점",
"region": "인천",
"type": "가맹",
"sv": "문소율"
},
{
"code": "ND-1161",
"name": "누리담 계양역점",
"region": "인천",
"type": "직영",
"sv": "문소율"
},
{
"code": "ND-1162",
"name": "누리담 서면점",
"region": "부산 · 경남",
"type": "직영",
"sv": "배성민"
},
{
"code": "ND-1164",
"name": "누리담 해운대점",
"region": "부산 · 경남",
"type": "직영",
"sv": "배성민"
},
{
"code": "ND-1165",
"name": "누리담 광안리점",
"region": "부산 · 경남",
"type": "가맹",
"sv": "배성민"
},
{
"code": "ND-1166",
"name": "누리담 창원점",
"region": "부산 · 경남",
"type": "가맹",
"sv": "배성민"
},
{
"code": "ND-1169",
"name": "누리담 창원역점",
"region": "부산 · 경남",
"type": "가맹",
"sv": "배성민"
},
{
"code": "ND-1171",
"name": "누리담 김해점",
"region": "부산 · 경남",
"type": "직영",
"sv": "배성민"
},
{
"code": "ND-1172",
"name": "누리담 양산점",
"region": "부산 · 경남",
"type": "가맹",
"sv": "배성민"
},
{
"code": "ND-1175",
"name": "누리담 양산2호점",
"region": "부산 · 경남",
"type": "가맹",
"sv": "배성민"
},
{
"code": "ND-1177",
"name": "누리담 센텀점",
"region": "부산 · 경남",
"type": "가맹",
"sv": "배성민"
},
{
"code": "ND-1179",
"name": "누리담 센텀2호점",
"region": "부산 · 경남",
"type": "가맹",
"sv": "배성민"
},
{
"code": "ND-1180",
"name": "누리담 동성로점",
"region": "대구 · 경북",
"type": "가맹",
"sv": "정가은"
},
{
"code": "ND-1181",
"name": "누리담 동성로2호점",
"region": "대구 · 경북",
"type": "직영",
"sv": "정가은"
},
{
"code": "ND-1183",
"name": "누리담 수성못점",
"region": "대구 · 경북",
"type": "가맹",
"sv": "정가은"
},
{
"code": "ND-1186",
"name": "누리담 수성못2호점",
"region": "대구 · 경북",
"type": "가맹",
"sv": "정가은"
},
{
"code": "ND-1189",
"name": "누리담 포항점",
"region": "대구 · 경북",
"type": "가맹",
"sv": "정가은"
},
{
"code": "ND-1191",
"name": "누리담 포항2호점",
"region": "대구 · 경북",
"type": "직영",
"sv": "정가은"
},
{
"code": "ND-1194",
"name": "누리담 구미점",
"region": "대구 · 경북",
"type": "가맹",
"sv": "정가은"
},
{
"code": "ND-1196",
"name": "누리담 경산점",
"region": "대구 · 경북",
"type": "가맹",
"sv": "정가은"
},
{
"code": "ND-1199",
"name": "누리담 둔산점",
"region": "충청 · 호남",
"type": "가맹",
"sv": "윤승현"
},
{
"code": "ND-1200",
"name": "누리담 둔산역점",
"region": "충청 · 호남",
"type": "가맹",
"sv": "윤승현"
},
{
"code": "ND-1201",
"name": "누리담 세종점",
"region": "충청 · 호남",
"type": "가맹",
"sv": "윤승현"
},
{
"code": "ND-1203",
"name": "누리담 세종2호점",
"region": "충청 · 호남",
"type": "가맹",
"sv": "윤승현"
},
{
"code": "ND-1206",
"name": "누리담 청주점",
"region": "충청 · 호남",
"type": "가맹",
"sv": "윤승현"
},
{
"code": "ND-1209",
"name": "누리담 청주2호점",
"region": "충청 · 호남",
"type": "가맹",
"sv": "윤승현"
},
{
"code": "ND-1212",
"name": "누리담 천안점",
"region": "충청 · 호남",
"type": "직영",
"sv": "윤승현"
},
{
"code": "ND-1215",
"name": "누리담 천안2호점",
"region": "충청 · 호남",
"type": "가맹",
"sv": "윤승현"
},
{
"code": "ND-1217",
"name": "누리담 전주점",
"region": "충청 · 호남",
"type": "가맹",
"sv": "윤승현"
},
{
"code": "ND-1218",
"name": "누리담 광주상무점",
"region": "충청 · 호남",
"type": "직영",
"sv": "윤승현"
},
{
"code": "ND-1220",
"name": "누리담 충장로점",
"region": "충청 · 호남",
"type": "직영",
"sv": "윤승현"
},
{
"code": "ND-1221",
"name": "누리담 충장로2호점",
"region": "충청 · 호남",
"type": "직영",
"sv": "윤승현"
}
];

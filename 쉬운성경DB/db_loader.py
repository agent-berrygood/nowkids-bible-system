import sqlite3
import re
import os

# 성경 메타데이터 (약어 매핑용)
BIBLE_MAP = {
    "창세기": "gn", "출애굽기": "ex", "레위기": "lv", "민수기": "nu", "신명기": "dt",
    "여호수아": "jo", "사사기": "jg", "룻기": "rt", "사무엘상": "1s", "사무엘하": "2s",
    "열왕기상": "1k", "열왕기하": "2k", "역대상": "1c", "역대하": "2c", "에스라": "er",
    "느헤미야": "ne", "에스더": "et", "욥기": "jb", "시편": "ps", "잠언": "pr",
    "전도서": "ec", "아가": "ss", "이사야": "is", "예레미야": "jr", "예레미야애가": "lm",
    "에스겔": "ek", "다니엘": "dn", "호세아": "ho", "요엘": "jl", "아모스": "am",
    "오바댜": "ob", "요나": "jh", "미가": "mi", "나훔": "na", "하박국": "hk",
    "스바냐": "zp", "학개": "hg", "스가랴": "zc", "말라기": "ml", "마태복음": "mt",
    "마가복음": "mk", "누가복음": "lk", "요한복음": "jn", "사도행전": "ac", "로마서": "ro",
    "고린도전서": "1r", "고린도후서": "2r", "갈라디아서": "gl", "에베소서": "ep", "빌립보서": "ph",
    "골로새서": "cl", "데살로니가전서": "1t", "데살로니가후서": "2t", "디모데전서": "1m", "디모데후서": "2m",
    "디도서": "tt", "빌레몬서": "pm", "히브리서": "hb", "야고보서": "js", "베드로전서": "1p",
    "베드로후서": "2p", "요한1서": "1j", "요한2서": "2j", "요한3서": "3j", "유다서": "jd",
    "요한일서": "1j", "요한이서": "2j", "요한삼서": "3j", # 추가
    "요한계시록": "rv"
}

def setup_db():
    conn = sqlite3.connect('easy_bible.db')
    cur = conn.cursor()
    cur.execute('''
        CREATE TABLE IF NOT EXISTS bible (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            book_name TEXT,
            book_code TEXT,
            chapter INTEGER,
            verse INTEGER,
            content TEXT
        )
    ''')
    # 인덱스 추가 (검색 속도 향상)
    cur.execute('CREATE INDEX IF NOT EXISTS idx_book_code ON bible (book_code)')
    cur.execute('CREATE INDEX IF NOT EXISTS idx_chapter ON bible (chapter)')
    conn.commit()
    return conn, cur

def parse_line(line):
    # 형식: "창1:1 <세계의 시작> 태초에..." 또는 "창세기 1:1 태초에..."
    # 정규식 수정:
    # 1. 성경명 (한글/숫자)
    # 2. 장:절
    # 3. (선택) <소제목>
    # 4. 본문
    
    # 1. Remove optional <Assessment> or <Title> tags
    clean_line = re.sub(r'<[^>]+>', '', line).strip()
    
    # 2. Match pattern
    # "창1:1 태초에..." -> name="창", chap=1, verse=1, content="태초에..."
    # "창세기 1:1 태초에..."
    pattern = r"^([가-힣\w\s]+?)\s*(\d+):(\d+)\s+(.+)$"
    match = re.match(pattern, clean_line)
    
    if match:
        name, chap, verse, content = match.groups()
        return name.strip(), int(chap), int(verse), content.strip()
    
    # 디버깅: 매칭 실패 시 출력 (처음 10개만)
    if not hasattr(parse_line, 'fail_count'):
        parse_line.fail_count = 0
    
    if parse_line.fail_count < 10:
        print(f"매칭 실패: '{clean_line}' (원본: '{line.strip()}')")
        parse_line.fail_count += 1
        
    return None


def import_from_folder(base_folder):
    conn, cur = setup_db()
    
    total_count = 0
    
    # 구약, 신약 폴더 순회
    for subfolder in ['구약', '신약']:
        folder_path = os.path.join(base_folder, subfolder)
        if not os.path.exists(folder_path):
            print(f"폴더 없음: {folder_path}")
            continue
            
        print(f"[{subfolder}] 데이터 로드 중...")
        
        # 파일 목록 정렬 (01, 02 순서를 위해)
        files = sorted(os.listdir(folder_path))
        
        for filename in files:
            if not filename.endswith('.txt'): continue
            
            # 파일명에서 성경 이름 추출 (예: "01 창세기.txt" -> "창세기")
            # 공백으로 분리 후 두 번째 요소 사용 (만약 형식이 다르면 첫 번째 시도)
            parts = filename.replace('.txt', '').split()
            if len(parts) >= 2:
                file_book_name = parts[1]
            else:
                file_book_name = parts[0]
                
            # 파일명 기반 코드 찾기
            file_code = BIBLE_MAP.get(file_book_name, "")
            
            # 파일명 매핑 실패 시 예외 처리
            if not file_code:
                # 직접 매핑 시도 (숫자 제거 등)
                clean_name = re.sub(r'[\d\s]+', '', filename.replace('.txt', ''))
                file_code = BIBLE_MAP.get(clean_name, "")
            
            print(f"  - {filename} 처리 중... (성경: {file_book_name}, 코드: {file_code})")
            
            file_path = os.path.join(folder_path, filename)
            batch_data = []
            
            try:
                # 인코딩: cp949 (한글 윈도우 텍스트 파일 표준)
                with open(file_path, 'r', encoding='cp949') as f:
                    for line in f:
                        if not line.strip(): continue
                        
                        parsed = parse_line(line)
                        if parsed:
                            _, chap, verse, content = parsed # 라인의 성경이름은 무시
                            
                            if file_code:
                                batch_data.append((file_book_name, file_code, chap, verse, content))
                            else:
                                if not hasattr(import_from_folder, 'map_fail_count'):
                                    import_from_folder.map_fail_count = 0
                                if import_from_folder.map_fail_count < 5:
                                    print(f"    코드 매핑 실패: {file_book_name}")
                                    import_from_folder.map_fail_count += 1
                                    
                    if batch_data:
                        cur.executemany('INSERT INTO bible (book_name, book_code, chapter, verse, content) VALUES (?, ?, ?, ?, ?)', batch_data)
                        conn.commit()
                        total_count += len(batch_data)
                        
            except Exception as e:
                print(f"    오류 발생: {e}")

    print(f"전체 {total_count}절 입력 완료!")
    conn.close()

if __name__ == "__main__":
    target_folder = r'c:\Users\Administrator\Desktop\project temp\nowkids-online\쉬운성경-텍스트'
    if os.path.exists(target_folder):
        import_from_folder(target_folder)
    else:
        print(f"'{target_folder}' 폴더를 찾을 수 없습니다.")


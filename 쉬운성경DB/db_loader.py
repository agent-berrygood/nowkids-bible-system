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
    # 형식 예: "창세기 1:1 태초에 하나님이..." 또는 "창1:1 태초에..."
    # 정규식으로 분리
    # (성경이름) (장):(절) (내용)
    pattern = r"^([가-힣\w\s]+?)\s*(\d+):(\d+)\s+(.+)$"
    match = re.match(pattern, line.strip())
    if match:
        name, chap, verse, content = match.groups()
        name = name.strip()
        
        # 이름 정규화 (약어 처리 등 필요시 추가)
        # 여기서는 전체 이름이 들어온다고 가정하거나 BIBLE_MAP의 키와 일치해야 함
        
        return name, int(chap), int(verse), content
    return None

def import_text_file(filename):
    conn, cur = setup_db()
    
    print(f"'{filename}' 파일에서 데이터 가져오는 중...")
    
    count = 0
    batch_data = []
    
    try:
        with open(filename, 'r', encoding='utf-8') as f: # utf-8 또는 cp949 확인 필요
            for line in f:
                if not line.strip(): continue
                
                parsed = parse_line(line)
                if parsed:
                    name, chap, verse, content = parsed
                    code = BIBLE_MAP.get(name, "")
                    
                    # 맵핑되지 않은 성경 이름이면 경고 후 스킵하거나 그냥 넣음
                    if not code and name in ["단이엘"]: # 예외 처리
                         code = "dn"
                    
                    batch_data.append((name, code, chap, verse, content))
                    
                    if len(batch_data) >= 1000:
                        cur.executemany('INSERT INTO bible (book_name, book_code, chapter, verse, content) VALUES (?, ?, ?, ?, ?)', batch_data)
                        conn.commit()
                        count += len(batch_data)
                        batch_data = []
                        print(f"{count}절 입력 중...")

        if batch_data:
            cur.executemany('INSERT INTO bible (book_name, book_code, chapter, verse, content) VALUES (?, ?, ?, ?, ?)', batch_data)
            conn.commit()
            count += len(batch_data)

        print(f"총 {count}절 입력 완료!")

    except UnicodeDecodeError:
        print("인코딩 오류! 파일이 UTF-8이 아닐 수 있습니다. encoding='cp949'로 시도해보세요.")
    except FileNotFoundError:
        print(f"'{filename}' 파일을 찾을 수 없습니다.")
        
    conn.close()

if __name__ == "__main__":
    # 사용자가 'bible_data.txt'에 텍스트를 넣었다고 가정
    if not os.path.exists('bible_data.txt'):
        print("'bible_data.txt' 파일이 없습니다. 쉬운성경 텍스트 파일을 이 이름으로 저장해주세요.")
        # 샘플 파일 생성
        with open('bible_data.txt', 'w', encoding='utf-8') as f:
            f.write("창세기 1:1 태초에 하나님이 천지를 창조하셨습니다.\n창세기 1:2 지구는 아무 형태도 없이 텅 비어 있었고...\n")
        print("샘플 'bible_data.txt'를 생성했습니다. 이 파일을 실제 데이터로 교체하고 다시 실행하세요.")
    
    import_text_file('bible_data.txt')

# 선택하며 배우는 인터랙티브 동화

**[▶ 동화 바로 플레이](https://publiser00.github.io/interactive-storybook/)**

5~8세 어린이가 주인공과 함께 문제를 풀고 다음 장면을 바꾸는 웹 동화책입니다. 숲, 항구, 우체통 마을 중 한 곳을 누르고 책 표지를 선택하면 이야기가 시작됩니다. 설치 없이 브라우저에서 읽을 수 있습니다.

| 장소 | 이야기 | 아이가 하는 일 |
| --- | --- | --- |
| 숲 | 토리와 달빛 소풍 | 꽃과 등불을 분류하고 다리를 고칩니다. 고른 과일을 친구들에게 똑같이 나눕니다. |
| 항구 | 바다와 등대 | 나루와 부표를 세고, 선택한 배에 짐을 싣고 내리며 덧셈과 뺄셈을 연습합니다. |
| 우체통 마을 | 참새 모모의 첫 배달 | 배달 순서를 정하고 간판과 봉투에 알맞은 글자를 채웁니다. |

소리를 켜면 한국어 낭독과 배경음악이 재생됩니다. 스피커를 누르면 현재 장면을 다시 들을 수 있습니다. 마지막 장에서는 지나온 장면을 살펴보고 원하는 활동을 다시 할 수 있습니다. 휴대폰과 태블릿은 가로 화면을 권장합니다.

## 구현 소스

| 파일 | 주요 내용 |
| --- | --- |
| [library-tori.js](library-tori.js) | 메인 화면, 작품 선택, 토리의 선택 경로와 활동 |
| [harbor-momo.js](harbor-momo.js) | 나루의 수학 활동, 모모의 낱말 활동과 정답 판정 |
| [reader.html](reader.html), [host.html](host.html) | 동화책의 내부 화면과 바깥 화면 구성 |
| [activities.css](activities.css), [tori.css](tori.css) | 활동과 캐릭터의 움직임, 선택 표시 |
| [landscape.css](landscape.css), [device.js](device.js) | 가로 화면의 책 테두리와 그림 비율 조정 |
| [build.py](build.py), [assets.zip](assets.zip) | 단일 HTML 생성기와 삽화, 음원, 글꼴 원본 |

## 오프라인 실행과 빌드

저장소를 내려받아 압축을 푼 뒤 `index.html`을 열면 인터넷 연결 없이도 실행할 수 있습니다.

코드를 수정한 경우 Python 3.8 이상에서 다음 명령으로 `dist/index.html`을 생성합니다. 별도 패키지는 필요하지 않습니다. 미디어를 수정할 때는 `assets.zip`을 풀고 `assets` 폴더의 파일을 교체하면 빌드 시 해당 파일을 우선 사용합니다.

```sh
python build.py
```

## 제작과 출처

- 밑그림에 생성형 AI로 종이 오리기 질감을 적용하고, Codex를 활용해 코드를 작성하고 동작을 점검했습니다.
- 한국어 낭독은 ElevenLabs의 Anna Kim 음성으로 제작했습니다.
- 배경음악은 오정석의 [My Mistake](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?menuNo=200020&wrtSn=13243501)입니다. 한국저작권위원회 공유마당 제공, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 낭독 중에는 재생 음량을 낮춥니다.
- 글꼴은 배달의민족 주아체입니다. [SIL Open Font License](OFL.txt)

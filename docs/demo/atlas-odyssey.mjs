// Demo: the three ways to record a learned item, on the deployed app.
// Scenes: 1 job families → 2 Web·Mobile map, Backend learning route → 3 start step 1 (Internet) →
// 4 AI tutor on "What is HTTP?" until it passes → 5 own evidence on "What is hosting?" →
// 6 AI suggestions from a pasted note → 7 counts on the map.
// Saving writes to production, so it only happens with DEMO_SAVE=1; otherwise the pointer stops on each save button.
export const meta = { name: 'atlas-odyssey-demo', url: 'https://atlas-odyssey.smeteor0213.workers.dev/' };

// Learner answers for the tutor. Its questions vary per run, so each turn picks the unused
// answer whose keywords best match the tutor's latest question.
const ANSWERS = [
  {
    keys: ['본인 말', '설명해', '무엇', '뭔지', '핵심', '역할'],
    text: 'HTTP는 클라이언트가 요청을 보내면 서버가 응답을 돌려주는 요청-응답 프로토콜이에요. 요청엔 메서드, 경로, 헤더, 본문이 있고 응답엔 상태 코드, 헤더, 본문이 있어요. stateless라서 로그인 상태는 쿠키나 토큰으로 유지해요.',
  },
  {
    keys: ['로그인', '쿠키', '세션', '토큰', '비밀번호', '헤더로', '누구인지', '상태를 이어'],
    text: '로그인 폼은 POST /login으로 보내고 아이디랑 비밀번호는 URL이 아니라 본문에 담아요. 성공하면 서버가 200 OK와 함께 Set-Cookie 헤더로 세션 ID를 내려주고, 브라우저는 다음 요청마다 Cookie 헤더에 그 세션 ID를 실어 보내요. 서버는 그 ID로 세션 저장소를 찾아서 같은 사용자인지 알아봐요. 비밀번호가 틀리면 401 Unauthorized를 돌려주고 쿠키는 안 줘요.',
  },
  {
    keys: ['메서드', '조회', '작성', 'API', 'GET', 'POST', '게시글', '멱등'],
    text: '사용자 조회는 GET /users/{id}로 하고, 있으면 200 OK, 없으면 404 Not Found를 돌려줘요. 게시글 작성은 POST /posts로 하고, 성공하면 새로 만든 자원이라 201 Created와 Location 헤더를 줘요. GET은 서버 상태를 안 바꿔서 여러 번 보내도 결과가 같은 멱등한 메서드지만, POST는 보낼 때마다 글이 생기니까 멱등하지 않아요.',
  },
  {
    keys: ['상태 코드', '에러', '실패', '오류', '캐시', 'HTTPS', '보안'],
    text: '입력이 잘못되면 400, 인증이 안 됐으면 401, 권한이 없으면 403, 대상이 없으면 404, 서버 오류면 500이에요. 캐시는 Cache-Control이나 ETag 헤더로 조절하고, 실서비스에선 HTTPS로 TLS 위에서 암호화해서 보내요. 그래야 쿠키나 비밀번호가 중간에 노출되지 않아요.',
  },
];

const OWN_NOTE = 'atlas-odyssey를 Cloudflare Workers에 직접 배포함 (https://atlas-odyssey.smeteor0213.workers.dev)';
const PASTED_NOTE = `오늘 Express로 게시글 REST API를 만들었다. GET /posts는 목록, POST /posts는 작성이고 없는 글은 404를 돌려주게 했다.
PostgreSQL에 posts 테이블을 만들고 created_at에 인덱스를 걸어서 최신순 조회를 빠르게 했다.
조회 결과는 Redis에 60초 캐싱해서 평균 응답 시간이 120ms에서 15ms로 줄었다.`;

function pickAnswer(question, used) {
  let best = -1;
  let bestScore = -1;
  ANSWERS.forEach((a, i) => {
    if (used.has(i)) return;
    const score = a.keys.filter((k) => question.includes(k)).length;
    if (score > bestScore) {
      best = i;
      bestScore = score;
    }
  });
  return best;
}

export default async function (demo) {
  const { page } = demo;
  const save = process.env.DEMO_SAVE === '1';
  await page.locator('.island').first().waitFor();
  await demo.pause(1800);

  // 2. Web·Mobile map, Backend learning route.
  await demo.click(page.locator('.island', { hasText: 'Web·Mobile' }));
  await page.locator('.section-node').first().waitFor();
  await demo.pause(1200);
  await demo.click(page.locator('.leaf', { hasText: 'Backend' }).locator('.leaf-disc'));
  await page.locator('.route-step').first().waitFor();
  await demo.pause(1500);
  await demo.moveTo(demo.width * 0.8, demo.height * 0.6);
  await demo.scroll(300);
  await demo.pause(700);
  await demo.scroll(-300);
  await demo.pause(500);

  // 3. Start step 1.
  await demo.click(page.locator('.panel .ink-button', { hasText: '단계' }));
  await page.locator('.item').first().waitFor();
  await demo.pause(1200);

  // 4. AI tutor.
  const item = page.locator('.item', { hasText: 'What is HTTP?' });
  await item.scrollIntoViewIfNeeded();
  await demo.pause(400);
  await demo.click(item.locator('.ink-button', { hasText: 'AI랑 학습' }));
  const saveButton = item.locator('button', { hasText: '학습 완료로 저장' });
  const waitTurn = async (n) => {
    await item.locator('.tutor-msg.tutor:not(.pending)').nth(n - 1).waitFor({ timeout: 60000 });
    await item.locator('.tutor-msg.pending').waitFor({ state: 'detached', timeout: 60000 });
  };
  await waitTurn(1);
  await demo.pause(2200);
  let passed = false;
  const used = new Set();
  for (let i = 0; i < ANSWERS.length && !passed; i++) {
    const question = await item.locator('.tutor-msg.tutor').last().innerText();
    const pick = pickAnswer(question, used);
    used.add(pick);
    console.error(`turn ${i + 1}: answer ${pick}`);
    const box = item.locator('.mark-form textarea');
    await box.scrollIntoViewIfNeeded();
    await demo.type(box, ANSWERS[pick].text, { delay: 16 });
    await demo.pause(400);
    await demo.click(item.locator('.mark-form .ink-button', { hasText: '보내기' }));
    await waitTurn(i + 2);
    await item.locator('.tutor-msg.tutor').last().scrollIntoViewIfNeeded();
    passed = await saveButton.isVisible();
    await demo.pause(passed ? 2800 : 2200);
  }
  console.error(`tutor passed: ${passed}`);
  if (!passed && save) throw new Error('tutor did not pass within the prepared answers');
  if (save) {
    await demo.click(saveButton);
    await item.locator('.badge.on').waitFor({ timeout: 15000 });
  } else if (passed) {
    await demo.hover(saveButton);
  }
  await demo.pause(1500);

  // 5. Own evidence.
  const hosting = page.locator('.item', { hasText: 'What is hosting?' });
  await hosting.scrollIntoViewIfNeeded();
  await demo.pause(400);
  await demo.click(hosting.locator('button', { hasText: '익혔어' }));
  await demo.type(hosting.locator('.mark-form textarea'), OWN_NOTE, { delay: 18 });
  await demo.pause(500);
  const ownSave = hosting.locator('.mark-form .ink-button', { hasText: '저장' });
  if (save) {
    await demo.click(ownSave);
    await hosting.locator('.badge.on').waitFor({ timeout: 15000 });
    await hosting.scrollIntoViewIfNeeded();
  } else {
    await demo.hover(ownSave);
  }
  await demo.pause(1800);

  // 6. AI suggestions from a pasted note.
  await demo.click(page.locator('.tree-actions .ink-button', { hasText: 'AI 제안' }));
  const area = page.locator('#suggest-text');
  await area.waitFor();
  await demo.click(area);
  await demo.pause(300);
  await area.fill(PASTED_NOTE); // a paste, not typing
  await demo.pause(1500);
  await demo.click(page.locator('.suggest-form .ink-button'));
  await page.locator('.suggestion, .panel .loading, .panel .error').first().waitFor({ timeout: 90000 });
  await demo.pause(2500);
  const first = page.locator('.suggestion').first();
  if (await first.count()) {
    await demo.moveTo(demo.width * 0.8, demo.height * 0.55);
    await demo.scroll(240);
    await demo.pause(1500);
    const ok = first.locator('.ink-button', { hasText: '확인' });
    await first.scrollIntoViewIfNeeded();
    if (save) {
      await demo.click(ok);
      await first.locator('.status-note.on').waitFor({ timeout: 15000 });
    } else {
      await demo.hover(ok);
    }
    await demo.pause(1800);
  }

  // 7. Counts on the map.
  await demo.moveTo(demo.width * 0.35, demo.height * 0.45);
  await demo.pause(2500);
}

'use strict';

const $ = id => document.getElementById(id);
const fileNames = ['group_chats', 'character_cards', 'text_assets', 'behavior_dialogues'];
const byId = items => new Map(items.map(item => [item.id, item]));
const typeLabels = { behavior: '行为', knowledge: '知识', reality: '现实' };
let groups, characters, cards, behaviors, scenes, strategies;
let group, timeline, state, autoplay;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function button(label, onClick, disabled = false) {
  const node = element('button', label);
  node.type = 'button';
  node.onclick = onClick;
  node.disabled = disabled;
  return node;
}

function start(groupId) {
  stopAutoplay();
  group = groups.get(groupId);
  timeline = scenes.filter(scene => scene.group_id === groupId).sort((a, b) => a.day - b.day);
  state = {
    day: 0, visible: 1, clues: new Set(), responses: new Map(), followups: new Map(),
    stats: new Map(group.members.map(({ character_id: id }) => [id, {
      ...characters.get(id).stats, progress: 0
    }]))
  };
  $('group').value = groupId;
  $('status').textContent = '';
  render();
}

function name(id) {
  return group.members.find(member => member.character_id === id)?.role
    ?? characters.get(id)?.nickname ?? '助手';
}

function renderMessage(speaker, text, marks = []) {
  const node = element('div', undefined, speaker ? 'message' : 'message assistant');
  node.append(element('small', name(speaker)));
  if (marks.length) {
    const saved = marks.every(mark => state.clues.has(mark.clue_id));
    const clue = button(text, () => {
      for (const mark of marks) state.clues.add(mark.clue_id);
      $('status').textContent = '已记录线索';
      render(true);
    });
    clue.className = 'bubble';
    clue.setAttribute('aria-pressed', String(saved));
    if (saved) clue.setAttribute('aria-label', '已记录线索。' + text);
    node.append(clue);
  } else {
    node.append(element('p', text));
  }
  $('messages').append(node);
}

function stopAutoplay() {
  clearInterval(autoplay);
  autoplay = undefined;
}

function reveal() {
  const scene = timeline[state.day];
  state.visible = Math.min(state.visible + 1, scene.messages.length);
  if (state.visible === scene.messages.length) stopAutoplay();
  render();
}

function respond(scene, option) {
  if (state.responses.has(scene.id)) return;
  state.responses.set(scene.id, option);
  const reply = option.npc_reply;
  const stats = state.stats.get(reply.speaker_id);
  const clamp = value => Math.max(0, Math.min(100, value));
  stats.health = clamp(stats.health + reply.effects.health_delta);
  stats.trust = clamp(stats.trust + reply.effects.trust_delta);
  stats.progress += reply.effects.problem_progress;
  for (const followup of scene.conditional_followups) {
    if (!followup.condition.match(/r0[1-4]/g)?.includes(option.strategy_id)) continue;
    const later = timeline.slice(state.day + 1).find(candidate =>
      candidate.messages.some(message => message.speaker_id === followup.speaker_id));
    const destination = later?.id ?? scene.id;
    if (!state.followups.has(destination)) state.followups.set(destination, []);
    state.followups.get(destination).push(followup);
  }
  $('status').textContent = '已发送回应';
  render();
}

function render(keepScroll = false) {
  const scene = timeline[state.day];
  const complete = state.visible >= scene.messages.length;
  const response = state.responses.get(scene.id);
  const log = $('messages');
  const previousScroll = log.scrollTop;
  log.replaceChildren();
  $('scene-title').textContent = scene.title;
  $('date').textContent = '第 ' + scene.day + ' 天 · ' + scene.time;
  const followups = state.followups.get(scene.id) ?? [];
  for (const message of scene.messages.slice(0, state.visible)) {
    renderMessage(message.speaker_id, message.text, message.clue_marks);
  }
  if (complete) {
    for (const followup of followups) {
      if (!scene.conditional_followups.includes(followup)) renderMessage(followup.speaker_id, followup.text);
    }
  }
  if (response) {
    renderMessage(null, response.text);
    renderMessage(response.npc_reply.speaker_id, response.npc_reply.text);
    for (const followup of followups) {
      if (scene.conditional_followups.includes(followup)) renderMessage(followup.speaker_id, followup.text);
    }
  }
  log.scrollTop = keepScroll ? previousScroll : log.scrollHeight;
  $('next-message').hidden = complete;
  $('play').hidden = complete;
  $('play').textContent = autoplay ? '暂停播放' : '自动播放';
  $('play').setAttribute('aria-pressed', String(Boolean(autoplay)));
  $('next-scene').hidden = !complete;
  $('next-scene').textContent = state.day + 1 === timeline.length ? '查看本群记录' : '下一天';
  $('restart').hidden = false;
  $('panel').hidden = false;
  renderCards(scene, complete, response);
  renderHistory();
  renderPeople();
}

function renderCards(scene, complete, response) {
  const list = $('cards');
  const options = $('responses');
  list.replaceChildren();
  options.replaceChildren();
  const unlocked = new Set();
  for (const id of scene.card_unlocks) {
    const card = cards.get(id);
    const required = card.unlock_rule.required_clue_ids;
    const count = required.filter(clue => state.clues.has(clue)).length;
    const box = element('div', undefined, 'card');
    if (count === required.length) {
      unlocked.add(id);
      const details = element('details');
      details.append(element('summary', typeLabels[card.type] + ' · ' + card.title),
        element('p', card.content));
      const behavior = behaviors.get(card.source_behavior_id);
      if (behavior) {
        details.append(element('small', '主题索引 · ' + behavior.category + ' / ' + behavior.behavior));
      }
      box.append(details);
    } else {
      box.append(element('span', typeLabels[card.type] + '卡 · 线索 ' + count + '/' + required.length));
      if (card.unlock_rule.cross_day) box.append(element('small', ' · 含前几天的线索'));
    }
    list.append(box);
  }
  if (response) {
    options.append(element('p', '行动点剩余 ' + (3 - response.action_points) + '/3'));
    return;
  }
  if (!complete) return;
  options.append(element('h3', '选择回应 · 3 行动点'));
  for (const option of scene.response_options) {
    const ready = option.required_cards.every(id => unlocked.has(id));
    const row = element('details');
    row.append(element('summary', strategies[option.strategy_id].name + ' · ' + option.action_points + ' 点'),
      element('p', ready ? option.text : '收齐所需卡片后可查看与发送。'),
      button('发送回应', () => respond(scene, option), !ready));
    options.append(row);
  }
}

function renderHistory() {
  const history = $('history');
  const list = $('past-messages');
  history.hidden = state.day === 0;
  list.replaceChildren();
  for (const scene of timeline.slice(0, state.day)) {
    list.append(element('h3', '第 ' + scene.day + ' 天 · ' + scene.title));
    for (const message of scene.messages) {
      const label = name(message.speaker_id) + '：' + message.text;
      const marks = message.clue_marks ?? [];
      if (!marks.length) {
        list.append(element('p', label));
        continue;
      }
      const clue = button(label, () => {
        marks.forEach(mark => state.clues.add(mark.clue_id));
        $('status').textContent = '已记录跨日线索';
        render(true);
      });
      clue.className = 'bubble';
      clue.setAttribute('aria-pressed', String(marks.every(mark => state.clues.has(mark.clue_id))));
      list.append(clue);
    }
  }
}

function renderPeople() {
  const list = $('people');
  list.replaceChildren(element('h3', '群成员'));
  for (const { character_id: id } of group.members) {
    const character = characters.get(id);
    const stats = state.stats.get(id);
    const entry = element('details');
    entry.append(element('summary', name(id) + ' · 信任 ' + stats.trust + ' · 健康 ' + stats.health),
      element('p', character.signature),
      element('small', character.tags.personality.label + ' · 问题进展 +' + stats.progress));
    list.append(entry);
  }
}

function advance() {
  if (state.day + 1 === timeline.length) {
    $('scene-title').textContent = group.name + ' · 群聊记录';
    $('date').textContent = '';
    $('messages').replaceChildren(element('p',
      '已读 ' + timeline.length + ' 天，收集 ' + state.clues.size + ' 条线索，发送 ' + state.responses.size + ' 次回应。'));
    $('next-scene').hidden = true;
    $('cards').replaceChildren();
    $('responses').replaceChildren();
    $('history').hidden = true;
  } else {
    state.day++;
    state.visible = 1;
    $('status').textContent = '';
    render();
  }
}

async function load() {
  const [groupData, peopleData, textData, behaviorData] = await Promise.all(fileNames.map(async file => {
    const result = await fetch('data/diet_' + file + '.json');
    if (!result.ok) throw new Error(file + ' HTTP ' + result.status);
    return result.json();
  }));
  groups = byId(groupData.groups);
  characters = byId(peopleData.characters);
  cards = byId(textData.cards);
  scenes = textData.scenes;
  strategies = textData.meta.strategy_definitions;
  behaviors = byId(behaviorData.items);
  for (const item of groups.values()) {
    $('group').add(new Option(item.name + ' · ' + item.difficulty_label, item.id));
  }
  $('group').disabled = false;
  $('group').onchange = () => start($('group').value);
  $('next-message').onclick = reveal;
  $('play').onclick = () => {
    if (autoplay) stopAutoplay();
    else autoplay = setInterval(reveal, 1100);
    render(true);
  };
  $('next-scene').onclick = advance;
  $('restart').onclick = () => start(group.id);
  start(groups.keys().next().value);
}

load().catch(error => {
  console.error(error);
  $('scene-title').textContent = '群聊数据加载失败';
  $('status').textContent = '请刷新页面重试。';
});

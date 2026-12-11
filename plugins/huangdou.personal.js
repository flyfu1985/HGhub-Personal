export const meta = {
  id: 'huangdou.personal',
  name: '黄豆短剧',
  version: '1.0.0',
  protocol: 1,
};

export default hg => {
  const card = { id: 'site', title: '黄豆短剧（网页入口）', type: 'short' };
  return {
    home: {
      getSections() {
        return { items: [{ id: 'entry', title: '网站入口', layout: 'row', items: [card] }], next: null };
      },
    },
    search: {
      search({ query }) {
        return { items: !query || card.title.includes(query) ? [card] : [], next: null };
      },
    },
    media: {
      getDetail({ id }) {
        if (id !== 'site') throw new hg.PluginError('NOT_FOUND', '入口不存在');
        return { ...card, playlists: [{ id: 'main', episodes: [{ id: 'open', index: 1, label: '打开网站' }] }] };
      },
      resolvePlayback({ episodeId }) {
        if (episodeId !== 'open') throw new hg.PluginError('NOT_FOUND', '入口不存在');
        return { kind: 'external', url: 'https://wutgpzuv.cc/home', external: { app: '浏览器' } };
      },
    },
  };
};

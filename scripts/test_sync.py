import json
import unittest
import sync


class Selections(unittest.TestCase):
    def setUp(self):
        self.item = dict(title='关于自己', note='写给自己', path='/self/example/', year='2024', order=1)
        self.feeds = {site + '/homepage.json': '[]' for site in sync.SITES}
        self.url = next(iter(self.feeds))
        self.feeds[self.url] = json.dumps([self.item])

    def test_pick_translate_cache_edit_remove(self):
        def translate(text):
            self.assertEqual(text, ['关于自己', '写给自己'])
            return ['About me', 'To myself']
        initial = sync.sync([], self.feeds.get, translate)
        self.assertEqual(initial[0]['url'], sync.SITES[0] + self.item['path'])
        self.assertEqual(initial, sync.sync(initial, self.feeds.get, self.fail))
        self.item['note'] = '新的推荐语'
        self.feeds[self.url] = json.dumps([self.item])
        edited = sync.sync(initial, self.feeds.get, lambda texts: ['Edited'] if len(texts)==1 else [])
        self.assertEqual(edited[0]['enNote'], 'Edited')
        self.feeds[self.url] = '[]'
        self.assertEqual([], sync.sync(edited, self.feeds.get, self.fail))

    def test_invalid_source_keeps_snapshot(self):
        initial = sync.sync([], self.feeds.get, lambda t: ['Title', 'Note'])
        self.item['path'] = '//example.org/'
        self.feeds[self.url] = json.dumps([self.item])
        self.assertEqual(initial, sync.sync(initial, self.feeds.get, self.fail))

    def test_translation_failure(self):
        with self.assertRaises(ValueError):
            sync.sync([], self.feeds.get, lambda t: [])

if __name__ == '__main__':
    unittest.main()

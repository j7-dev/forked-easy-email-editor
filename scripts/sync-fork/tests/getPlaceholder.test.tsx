import { BasicType } from '@core/constants';
import { createBlockDataByType } from '@core/utils/createBlockDataByType';
import { getPlaceholder } from '@core/utils/getPlaceholder';
import { I18nManager } from '@core/utils/I18nManager';

const render = (type: string, mode: 'testing' | 'production' = 'testing') =>
  getPlaceholder({ data: createBlockDataByType(type as any), mode, idx: null } as any);

// 各種空白區塊的提示：沒有傳語系時要和原本的英文相同
const cases = [
  [BasicType.PAGE, 'Drop a Wrapper block here'],
  [BasicType.WRAPPER, 'Drop a Section block here'],
  [BasicType.SECTION, 'Drop a Column block here'],
  [BasicType.COLUMN, 'Drop a content block here'],
];

describe('getPlaceholder', () => {
  afterEach(() => I18nManager.setLocaleData({}));

  it.each(cases)('%s 沒有傳語系時維持英文', (type, text) => {
    expect(render(type)).toContain(`>${text}</text>`);
  });

  it.each(cases)('%s 有傳語系時顯示翻譯', (type, text) => {
    I18nManager.setLocaleData({ [text]: '拖曳到這裡' });
    expect(render(type)).toContain('>拖曳到這裡</text>');
    expect(render(type)).not.toContain(text);
  });

  it('翻譯含特殊字元時不會破壞 MJML', () => {
    I18nManager.setLocaleData({ 'Drop a Section block here': 'A & B <b>' });
    expect(render(BasicType.WRAPPER)).toContain('>A &amp; B &lt;b&gt;</text>');
  });

  it('正式輸出的信件不含提示', () => {
    expect(render(BasicType.PAGE, 'production')).toBeNull();
  });
});

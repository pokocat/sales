#!/usr/bin/env python3
"""验收 QSD 3 Tab 平铺结构"""
from playwright.sync_api import sync_playwright
import os

SHOT = '/tmp/dogfood-qsd-tabs/screenshots'
os.makedirs(SHOT, exist_ok=True)

def pe(e):
    try: print("[PAGE_ERROR]", str(e))
    except: pass
def cl(m):
    try:
        t = m.type
        if callable(t): t = t()
        if t in ("error", "warn"):
            print(f"[CONSOLE_{str(t).upper()}] {str(m.text() if callable(m.text) else m.text)}")
    except Exception: pass

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 390, 'height': 844})
    page.on("pageerror", pe)
    page.on("console", cl)

    page.goto('http://127.0.0.1:5173/')
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(1800)
    page.screenshot(path=f'{SHOT}/s01_home.png')
    print("===== 首页已加载 =====")

    try:
        btns = page.locator("button").all_inner_texts()
        print(f"首页按钮文本(前20): {[b.strip() for b in btns if b.strip()][:20]}")
    except Exception as e:
        print(f"按钮扫描失败: {e}")

    # Step 1.5: 点"立即启动"跳过登录
    print("点立即启动跳过登录")
    try:
        page.get_by_text("立即启动", exact=False).first.click()
        page.wait_for_timeout(2000)
    except Exception as e:
        print(f"  启动失败: {e}")
    page.screenshot(path=f'{SHOT}/s01b_after_launch.png')

    def show_buttons(tag):
        try:
            all_btns = page.locator("button").all_inner_texts()
            h4s = page.locator("h1,h2,h3,h4").all_inner_texts()
            print(f"[{tag}] 按钮(前25): {[b.strip() for b in all_btns if b.strip()][:25]}")
            print(f"[{tag}] 标题: {[h.strip() for h in h4s if h.strip()][:8]}")
        except Exception as e:
            print(f"[{tag}] 扫描失败: {e}")

    show_buttons("登录后")

    def list_text():
        try:
            all_divs = page.locator("div, span, p, a")
            txts = set()
            for i in range(min(all_divs.count(), 800)):
                t = all_divs.nth(i).inner_text().strip()
                if 0 < len(t) <= 15:
                    txts.add(t)
            return sorted(txts)
        except: return []

    # 1) 点顶部右上角"经销商端"展开三选切换器
    for t in ["经销商端", "经销商"]:
        try:
            loc = page.get_by_text(t, exact=False).first
            if loc.count() > 0:
                print(f"展开身份切换器: {t}")
                try: loc.click()
                except Exception as e: print(f"  失败: {e}")
                page.wait_for_timeout(1500)
                break
        except: pass
    # 2) 切换到平台端身份
    for t in ["平台端", "平台身份", "平台"]:
        try:
            loc = page.get_by_text(t, exact=False).first
            if loc.count() > 0:
                print(f"点击身份: {t}")
                try: loc.click()
                except Exception as e: print(f"  失败: {e}")
                page.wait_for_timeout(2000)
                break
        except: pass

    print(f"[切平台端后文本片段]: {list_text()[:60]}")
    show_buttons("切平台端后")
    page.screenshot(path=f'{SHOT}/s02_role_platform.png')

    # 3) 进入MiniApp主内容页：底部"市场"、"工作台"通常有商品卡列表
    for kw in ["市场", "工作台", "选品", "采购"]:
        try:
            loc = page.get_by_text(kw, exact=False).first
            if loc.count() > 0:
                print(f"进入顶部/底部tab: {kw}")
                try: loc.click()
                except: pass
                page.wait_for_timeout(1800)
                # 再扫描一次有没有"MiniApp / 进货采购 / 选品中心"这样的内嵌入口
                more = list_text()
                matches = [m for m in more if any(k in m for k in ["选品中心","进货采购","商品池","供品中心","采购中心","立即进货","待审商品"])]
                print(f"  子页候选入口: {matches}")
                if matches:
                    try:
                        page.get_by_text(matches[0], exact=False).first.click()
                        page.wait_for_timeout(2000)
                    except: pass
                break
        except: pass
    show_buttons("进子页后")
    page.screenshot(path=f'{SHOT}/s02b_enter_miniapp.png')

    # 4) 进入"营养补充剂平台"项目（OPC SaaS系统项目入口）
    def try_open_project():
        for kw in ["营养补充剂平台", "OPC", "SaaS", "批发平台", "财运便利店", "进入项目", "已加入项目"]:
            try:
                loc = page.get_by_text(kw, exact=False).first
                if loc.count() > 0:
                    print(f"打开项目入口: {kw}")
                    try: loc.click()
                    except Exception as e: print(f"  失败: {e}")
                    page.wait_for_timeout(2000)
                    return True
            except: pass
        return False
    try_open_project()
    # 如果没找到，点任何一个项目卡片
    if not ("进货采购" in page.locator("body").inner_text() or "选品中心" in page.locator("body").inner_text()):
        print("没直接进入OPC系统，再尝试一次点击项目卡片")
        try:
            cards = page.locator("h1, h2, h3, [class*='title'], [class*='name'], [role='button']")
            for i in range(min(cards.count(), 20)):
                t = cards.nth(i).inner_text().strip()
                if 2 <= len(t) <= 30 and ("平台" in t or "项目" in t or "营养" in t or "便利" in t):
                    print(f"  二次尝试点击项目入口: {t}")
                    try: cards.nth(i).click(); page.wait_for_timeout(2000); break
                    except: pass
        except Exception as e: print(f"  二次尝试失败: {e}")
    print(f"[进入项目后文本片段]: {list_text()[:60]}")
    show_buttons("进入项目后")
    page.screenshot(path=f'{SHOT}/s02c_opc_entry.png')

    # 点"进货采购"导航
    nav_done = False
    for kw in ["进货采购", "采购", "Purchase", "立即进货", "选品中心", "供品中心", "商品池"]:
        try:
            loc = page.get_by_text(kw, exact=False).first
            if loc.count() > 0:
                print(f"点击导航: {kw}")
                try: loc.click(); nav_done = True
                except: pass
                page.wait_for_timeout(1500)
                break
        except: pass
    if not nav_done:
        # 尝试点底部 tab / 数字序号 icon
        print("未找到文字导航，尝试枚举底部 6 个导航 icon 的文字")
        try:
            items = page.locator("nav button, nav div[role='tab'], [class*='bottom'] [class*='tab'], footer button, [class*='navItem']")
            for i in range(min(items.count(), 12)):
                txt = items.nth(i).inner_text().strip()
                print(f"  底部候选[{i}]: {txt[:40]}")
        except Exception as e:
            print(f"  底部候选枚举失败: {e}")

    page.screenshot(path=f'{SHOT}/s02_purchase.png')
    show_buttons("进导航后")
    page.wait_for_load_state('networkidle')

    # 点商品卡上的"立即进货"
    clicked = False
    for kw in ["立即进货", "去进货", "采购"]:
        try:
            loc = page.get_by_text(kw, exact=False).first
            if loc.count() > 0:
                print(f"点按钮打开QSD: {kw}")
                try: loc.click(); clicked = True
                except Exception as e: print(f"  失败: {e}")
                break
        except: pass
    if not clicked:
        cards = page.locator("div[class*='ProductCard'],div[class*='product-card'],div[class*='card']")
        print(f"兜底：找到 {cards.count()} 个card候选，尝试点击第1个")
        try:
            cards.first.click(); clicked = True
        except Exception as e: print(f"  card点击失败: {e}")

    page.wait_for_timeout(3000)
    page.screenshot(path=f'{SHOT}/s03_qsd_open.png')

    all_text = page.locator("body").inner_text()
    print("\n===== Tab 关键字扫描 =====")
    for kw in ["CPS推广", "一件代发", "批发囤货", "批发进货"]:
        c = all_text.count(kw)
        print(f"  {'✅' if c>0 else '❌'} '{kw}' 出现{c}次")

    print("\n===== 旧设计残留检查 =====")
    for l in ["供应商补贴", "运费与补贴", "代发/囤货切换", "平台批发采购"]:
        print(f"  {'⚠️ 残留' if l in all_text else '✅ 无'}: {l}")

    print("\n===== Tab切换测试 =====")
    for idx, kw in enumerate(["CPS推广", "一件代发", "批发囤货"], 1):
        try:
            page.get_by_text(kw, exact=False).first.click()
            page.wait_for_timeout(1300)
            page.screenshot(path=f'{SHOT}/s04_tab{idx}_{kw}.png')
            body = page.locator("body").inner_text()
            sigs = {
                "CPS推广": ["佣金", "推广渠道", "CPS"],
                "一件代发": ["代发价", "代发", "自动发货"],
                "批发囤货": ["批量阶梯价", "起订", "试水", "小批", "推荐", "最优价"],
            }
            hits = [s for s in sigs.get(kw, []) if s in body]
            print(f"  Tab{idx} {kw}: 命中特征 {len(hits)} 个 -> {hits}")
        except Exception as e:
            print(f"  Tab{idx} {kw} 异常: {e}")

    # 切到囤货Tab，检查4个收货方式
    try:
        page.get_by_text("批发囤货", exact=False).first.click()
        page.wait_for_timeout(1000)
    except: pass
    body = page.locator("body").inner_text()
    print("\n===== 收货方式·平台身份（应4全显）=====")
    for m in ["补充到云仓", "发到我的实体仓", "发送到我渠道商的地址", "发送到我的客户地址"]:
        print(f"  {'✅' if m in body else '❌ 缺失'}: {m}")
    page.screenshot(path=f'{SHOT}/s05_shipping_modes.png')

    browser.close()
    print(f"\n验收截图输出: {SHOT}")

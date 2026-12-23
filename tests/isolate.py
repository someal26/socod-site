"""Import this first in every browser test. It makes real servers unreachable: anything that is not this
computer goes to a closed port, so a test can never read or change live data, even by mistake.
Fake servers set up with page.route() still work, because they answer before the network is used."""
from playwright.sync_api import BrowserType

CLOSED = {"server": "http://127.0.0.1:9", "bypass": "127.0.0.1,localhost"}
_launch = BrowserType.launch


def launch(self, **kw):
    kw["proxy"] = CLOSED
    return _launch(self, **kw)


BrowserType.launch = launch

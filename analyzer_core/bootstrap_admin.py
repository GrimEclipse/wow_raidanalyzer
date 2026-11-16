"""Interactive, local-only initialization of the first administrator."""
from __future__ import annotations

import argparse
import getpass
import sys
import warnings

from analyzer_core.auth_store import AuthError, AuthStore, normalize_username, validate_password


def main() -> int:
    parser = argparse.ArgumentParser(description="首次部署：交互式创建第一个 admin，无默认账号或密码。")
    parser.parse_args()
    store = AuthStore()
    if store.has_admin_account():
        print("已存在 admin 账号，初始化已关闭（包括已停用的 admin）。", file=sys.stderr)
        return 1
    print(f"账号数据库：{store.db_path}")
    try:
        username = normalize_username(input("管理员用户名（3–32 位字母、数字、点、下划线或横线）："))
        # Refuse getpass's echoing fallback in redirected/noninteractive input.
        with warnings.catch_warnings():
            warnings.simplefilter("error", getpass.GetPassWarning)
            password = getpass.getpass("管理员密码（输入不显示）：")
            confirmation = getpass.getpass("再次输入密码：")
        if password != confirmation:
            raise AuthError("两次输入的密码不一致，未创建账号。")
        validate_password(password)
        user = store.initialize_first_admin(username, password)
    except getpass.GetPassWarning:
        print("当前终端无法隐藏密码输入，请在交互式终端中运行此命令。", file=sys.stderr)
        return 1
    except (EOFError, KeyboardInterrupt):
        print("\n初始化已取消，未创建账号。", file=sys.stderr)
        return 1
    except AuthError as error:
        print(str(error), file=sys.stderr)
        return 1
    print(f"首个 admin 已创建：{user['username']}。启动 server.py 后使用此账号登录。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""JST date/time helpers.

The point rules reset every day at 00:00 JST (定義書「日付リセットの境界値」).
We store timestamps in UTC but evaluate the "1日1回" boundary in JST.
"""
from datetime import date, datetime, timedelta, timezone

JST = timezone(timedelta(hours=9))


def now_jst() -> datetime:
    """Current time as a JST-aware datetime."""
    return datetime.now(JST)


def today_jst() -> date:
    """Current calendar date in JST (the daily-limit boundary)."""
    return now_jst().date()


def jst_day_bounds(target: date | None = None) -> tuple[datetime, datetime]:
    """Return [start, end) UTC datetimes for a JST calendar day.

    Used to query "did this happen today (JST)?" against UTC-stored timestamps.
    """
    target = target or today_jst()
    start_jst = datetime(target.year, target.month, target.day, tzinfo=JST)
    end_jst = start_jst + timedelta(days=1)
    return start_jst.astimezone(timezone.utc), end_jst.astimezone(timezone.utc)

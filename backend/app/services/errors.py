"""Domain errors raised by the service layer.

Each carries an HTTP status and a stable error code so the API layer can return
consistent JSON without knowing the business rules.
"""


class ServiceError(Exception):
    status_code = 400
    code = "bad_request"

    def __init__(self, message: str | None = None):
        super().__init__(message or self.code)
        self.message = message or self.code


class DailyLimitReached(ServiceError):
    status_code = 409
    code = "daily_limit_reached"


class InsufficientPoints(ServiceError):
    status_code = 409
    code = "insufficient_points"


class AlreadyOwned(ServiceError):
    status_code = 409
    code = "already_owned"


class RankNotMet(ServiceError):
    status_code = 403
    code = "rank_not_met"


class ResourceNotFound(ServiceError):
    status_code = 404
    code = "not_found"

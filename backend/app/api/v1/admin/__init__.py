from fastapi import APIRouter

from app.api.v1.admin import cars, dashboard, enquiries, test_drives

router = APIRouter()
router.include_router(cars.router, prefix="/cars", tags=["admin-cars"])
router.include_router(enquiries.router, prefix="/enquiries", tags=["admin-enquiries"])
router.include_router(test_drives.router, prefix="/test-drives", tags=["admin-test-drives"])
router.include_router(dashboard.router, prefix="/dashboard", tags=["admin-dashboard"])

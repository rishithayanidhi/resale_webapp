from fastapi import APIRouter

from app.api.v1.public import brands, cars, enquiries, test_drives

router = APIRouter()
router.include_router(cars.router, prefix="/cars", tags=["cars"])
router.include_router(brands.router, prefix="/brands", tags=["brands"])
router.include_router(enquiries.router, prefix="/enquiries", tags=["enquiries"])
router.include_router(test_drives.router, prefix="/test-drives", tags=["test-drives"])

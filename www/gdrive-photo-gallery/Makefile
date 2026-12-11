PORTNAME=	gdrive-photo-gallery
DISTVERSION=	2026.12.11.1
CATEGORIES=	www

MAINTAINER=	jan@sydanviita.fi
COMMENT=	Google Drive photo gallery web app

LICENSE=	MIT

#USE_GITHUB=	yes
#GH_ACCOUNT=	jantuomi
#GH_PROJECT=	${PORTNAME}
#GH_TAGNAME=	${DISTVERSION}
MASTER_SITES=	http://forge.internal/${PORTNAME}.git/snapshot/
DISTNAME=	${PORTNAME}-${DISTVERSION}

NO_ARCH=	yes
NO_BUILD=	yes

USES=		python:3.12+
RUN_DEPENDS=	${PYTHON_PKGNAMEPREFIX}APScheduler>0:devel/py-apscheduler@${PY_FLAVOR} \
		${PYTHON_PKGNAMEPREFIX}flask>0:www/py-flask@${PY_FLAVOR} \
		${PYTHON_PKGNAMEPREFIX}Flask-Compress>0:www/py-flask-compress@${PY_FLAVOR} \
		${PYTHON_PKGNAMEPREFIX}gunicorn>0:www/py-gunicorn@${PY_FLAVOR} \
		${PYTHON_PKGNAMEPREFIX}pillow>0:graphics/py-pillow@${PY_FLAVOR} \
		${PYTHON_PKGNAMEPREFIX}python-dotenv>0:www/py-python-dotenv@${PY_FLAVOR} \
		${PYTHON_PKGNAMEPREFIX}requests>0:www/py-requests@${PY_FLAVOR} \
		${PYTHON_PKGNAMEPREFIX}sqlite3>0:databases/py-sqlite3@${PY_FLAVOR}

SUB_LIST=	PYTHON_CMD=${PYTHON_CMD}

USE_RC_SUBR=	gdrive_photo_gallery

APPDIR=		${PREFIX}/gdrive-photo-gallery
STAGE_APPDIR=	${STAGEDIR}${APPDIR}

do-install:
	${MKDIR} ${STAGE_APPDIR}
	(cd ${WRKSRC} && ${COPYTREE_SHARE} . ${STAGE_APPDIR})

post-install:
	@(cd ${STAGEDIR}${PREFIX} && \
		${FIND} gdrive-photo-gallery -type f -o -type l | \
		${SORT}) >> ${TMPPLIST}

	@(cd ${STAGEDIR}${PREFIX} && \
		${FIND} gdrive-photo-gallery -type d | \
		${SORT} -r | \
		${SED} 's|^|@dir |') >> ${TMPPLIST}

.include <bsd.port.mk>

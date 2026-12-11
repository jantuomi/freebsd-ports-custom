PORTNAME=	expense-tracker
PORTVERSION=	1.0.1
PORTREVISION=	2
CATEGORIES=	www

MAINTAINER=	jan@sydanviita.fi
COMMENT=	Minimal personal expense tracker

LICENSE=	AGPLv3

USE_GITHUB=	yes
GH_ACCOUNT=	jantuomi
GH_PROJECT=	expense-tracker
GH_TAGNAME=	e7cccbfbc653e0ae6773961edde150ab4fd49981

NO_CHECKSUM=	yes
NO_ARCH=	yes
NO_BUILD=	yes

USES=		python:3.11+
RUN_DEPENDS=	${PYTHON_CMD}:lang/python${PYTHON_SUFFIX} \
		${PYTHON_PKGNAMEPREFIX}sqlite3>0:databases/py-sqlite3@${PY_FLAVOR}

SUB_LIST=	PYTHON_CMD=${PYTHON_CMD}

USE_RC_SUBR=	expense_tracker

do-install:
	${MKDIR} ${STAGEDIR}${PREFIX}/expense-tracker
	${INSTALL_SCRIPT} ${WRKSRC}/app.py ${STAGEDIR}${PREFIX}/expense-tracker/
	${INSTALL_DATA} ${WRKSRC}/favicon.png ${WRKSRC}/manifest.webmanifest \
		${STAGEDIR}${PREFIX}/expense-tracker/

post-install:
	@echo "expense-tracker/app.py" >> ${TMPPLIST}
	@echo "expense-tracker/favicon.png" >> ${TMPPLIST}
	@echo "expense-tracker/manifest.webmanifest" >> ${TMPPLIST}
	@echo "@dir expense-tracker" >> ${TMPPLIST}

.include <bsd.port.mk>

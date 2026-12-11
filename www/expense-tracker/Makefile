PORTNAME=	expense-tracker
PORTVERSION=	1.0.1
PORTREVISION=	3
CATEGORIES=	www

MAINTAINER=	jan@sydanviita.fi
COMMENT=	Minimal personal expense tracker

LICENSE=	AGPLv3

USE_GITHUB=	yes
GH_ACCOUNT=	jantuomi
GH_PROJECT=	expense-tracker
GH_TAGNAME=	609080462441a464acef93513d1ba3b713e2ccb0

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

PORTNAME=	nutritrace
DISTVERSIONPREFIX=	v
DISTVERSION=	1.4.0
PORTREVISION=	1
CATEGORIES=	www

MAINTAINER=	jan@sydanviita.fi
COMMENT=	Self-hosted nutrition and calorie tracker
WWW=		https://github.com/TraceApps/nutritrace

LICENSE=	AGPLv3
LICENSE_FILE=	${WRKSRC}/LICENSE

ONLY_FOR_ARCHS=	aarch64 amd64
ONLY_FOR_ARCHS_REASON=	frontend build requires FreeBSD esbuild and Rollup binaries

USES=		compiler:c++20-lang gmake nodejs:22,build,run \
		npm:npm,fetch,extract,build python:build sqlite:3

USE_GITHUB=	yes
GH_ACCOUNT=	TraceApps

NO_CHECKSUM=	yes

NPM_PREFETCH=	yes
NPM_PREFETCH_ARCHS=	aarch64 amd64
NPM_EXTRACT=	yes

USE_RC_SUBR=	nutritrace
SUB_FILES=	pkg-message

APPDIR=		${PREFIX}/libexec/${PORTNAME}
STAGE_APPDIR=	${STAGEDIR}${APPDIR}

do-build:
	cd ${WRKSRC} && ${SETENV} ${MAKE_ENV} ${NPM_CMDNAME} --offline run build
	cd ${WRKSRC}/server/node_modules/better-sqlite3 && \
		${SETENV} ${MAKE_ENV} PYTHON=${PYTHON_CMD} \
		GYP_DEFINES="sqlite_prefix=${LOCALBASE}" \
		${NPM_CMDNAME} --offline run build-release -- \
		--nodedir=${LOCALBASE} --make=${MAKE_CMD}

do-install:
	${MKDIR} ${STAGE_APPDIR}/server ${STAGE_APPDIR}/src/lib
	${INSTALL_DATA} ${WRKSRC}/package.json ${STAGE_APPDIR}/
	${INSTALL_DATA} ${WRKSRC}/src/lib/nutrition.js \
		${WRKSRC}/src/lib/sleep-quality.js ${STAGE_APPDIR}/src/lib/
	(cd ${WRKSRC}/server && \
		${COPYTREE_SHARE} 'lib middleware routes' ${STAGE_APPDIR}/server)
	${INSTALL_DATA} ${WRKSRC}/server/*.js ${WRKSRC}/server/package.json \
		${STAGE_APPDIR}/server/
	(cd ${WRKSRC} && ${COPYTREE_SHARE} dist ${STAGE_APPDIR}/server)
	cd ${WRKSRC}/server && ${TAR} -cf - node_modules | ${TAR} -xf - -C ${STAGE_APPDIR}/server
	${STRIP_CMD} ${STAGE_APPDIR}/server/node_modules/better-sqlite3/build/Release/better_sqlite3.node

post-install:
	cd ${STAGE_APPDIR}/server && ${LOCALBASE}/bin/node -e \
		'const db = new (require("better-sqlite3"))(":memory:"); db.prepare("SELECT 1").get(); db.close();'
	@(cd ${STAGEDIR}${PREFIX} && \
		${FIND} libexec/${PORTNAME} \( -type f -o -type l \) | \
		${SORT}) >> ${TMPPLIST}

.include <bsd.port.mk>

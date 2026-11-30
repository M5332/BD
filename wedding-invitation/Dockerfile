FROM nginx:1.29-alpine

COPY --chown=101:101 nginx.conf /etc/nginx/nginx.conf
COPY --chown=101:101 . /usr/share/nginx/html

USER 101:101
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]

FROM nginx:alpine

# Copy website files
COPY . /usr/share/nginx/html/

# Change Nginx port from 80 to 3000
RUN sed -i 's/listen       80;/listen       3000;/' /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
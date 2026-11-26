FROM ubuntu
# node running to must required OS thats why ubuntu installed

RUN apt-get update
RUN apt-get install -y curl  # curl is a tool from download inetrnate 
RUN curl -sL https://deb.nodesource.com/setup_25.x | bash -   # download file internate 
RUN apt-get upgrade -y        # kindof Restart
RUN apt-get install -y nodejs  


COPY package.json package.json
COPY package-lock.json package-lock.json
COPY index.js index.js

RUN npm install

EXPOSE 4500
ENTRYPOINT [ "node","index.js" ]

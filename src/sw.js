import {precacheAndRoute} from 'workbox-precaching';precacheAndRoute(self.__WB_MANIFEST);
self.addEventListener('push',e=>{const d=e.data?.json()||{};e.waitUntil(self.registration.showNotification(d.title||'Ember',{body:d.body,icon:'/icon.svg',badge:'/icon.svg'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('/'))});

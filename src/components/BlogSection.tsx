'use client';

import React, { useState } from 'react';
import { BlogPost } from '../types';
import { BLOGS_DATA } from '../data/toursData';
import { TRANSLATIONS, BLOGS_DATA_TRANSLATIONS } from '../data/translations';
import BlogVRPreviews from "./BlogVRPreviews";
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, Heart, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { useLanguage } from './providers/LanguageProvider';

interface BlogSectionProps {
  onBackToHome?: () => void;
  language?: 'en' | 'zh';
  initialPostId?: string;
}

export default function BlogSection({ onBackToHome, language: propLanguage, initialPostId }: BlogSectionProps = {}) {
  const { language: contextLanguage } = useLanguage();
  const language = propLanguage || contextLanguage;
  const [selectedPostId, setSelectedPostId] = useState<string | null>(initialPostId || null);
  const [likes, setLikes] = useState<{ [key: string]: number }>({
    'trekking-karakoram-packing': 142,
    'autumn-in-hunza-photographer': 289
  });
  const [likedList, setLikedList] = useState<{ [key: string]: boolean }>({});

  const t = TRANSLATIONS[language];

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isLiked = likedList[id];
    setLikedList({ ...likedList, [id]: !isLiked });
    setLikes({
      ...likes,
      [id]: isLiked ? likes[id] - 1 : likes[id] + 1
    });
  };

  const handleShare = (title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: title,
        text: language === 'zh' 
          ? `阅读西北探索为您独家编写的喀喇昆仑巨擘指南！` 
          : `Read this amazing article by Northbound Tours on trekking in Northern Pakistan!`,
        url: window.location.href
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(t.blog.shareSuccess || "Copied to clipboard!");
    }
  };

  const activePost = BLOGS_DATA.find((b) => b.id === selectedPostId);

  // Normalize IDs in case they differ between structures
  const getTranslatedBlog = (id: string, fb: BlogPost) => {
    const norm = id === 'trekking-karakoram-packing' ? 'karakoram-packing-guide' : id;
    const item = BLOGS_DATA_TRANSLATIONS[language].find(tr => tr.id === norm);
    return item ? {
      ...fb,
      title: item.title,
      category: item.category,
      excerpt: item.excerpt,
      content: item.content
    } : fb;
  };

  return (
    <div className="py-16 bg-slate-50 min-h-screen" id="blog-view-root">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Animated full reader view */}
        <AnimatePresence mode="wait">
          {activePost ? (() => {
            const translatedActive = getTranslatedBlog(activePost.id, activePost);
            return (
              <motion.article
                key="post-reader"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-4xl mx-auto border border-slate-100"
              >
                {/* Back CTA */}
                <div className="p-4 border-b border-slate-100 bg-white sticky top-0 flex items-center justify-between z-10 font-sans">
                  <button
                    onClick={() => {
                      setSelectedPostId(null);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    id="blog-back-to-list-btn"
                    className="flex items-center space-x-2 text-slate-650 hover:text-brand-green font-display font-bold text-sm transition-all focus:outline-none cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>{language === 'zh' ? '返回档案馆大厅' : 'Back to Guidebooks'}</span>
                  </button>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={(e) => handleLike(activePost.id, e)}
                      className="flex items-center space-x-1.5 text-xs text-slate-550 hover:text-red-500 transition-all cursor-pointer"
                    >
                      <Heart className={`h-4 w-4 ${likedList[activePost.id] ? 'fill-red-500 text-red-500' : ''}`} />
                      <span>{likes[activePost.id]} {language === 'zh' ? '点赞' : 'Likes'}</span>
                    </button>
                    <button
                      onClick={(e) => handleShare(translatedActive.title, e)}
                      id="blog-share-action"
                      className="flex items-center space-x-1 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all text-xs cursor-pointer"
                    >
                      <Share2 className="h-4 w-4" />
                      <span>{t.blog.shareBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Cover Image banner */}
                <div className="relative h-96 w-full">
                  <img
                    src={activePost.image}
                    alt={translatedActive.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white max-w-3xl">
                    <span className="bg-brand-apricot text-white py-1 px-3.5 rounded-full text-[10px] font-bold font-mono tracking-widest uppercase block w-fit mb-3">
                      {translatedActive.category}
                    </span>
                    <h1 className="font-display font-black text-2xl md:text-3xl lg:text-4xl leading-tight">
                      {translatedActive.title}
                    </h1>
                  </div>
                </div>

                {/* Post Metadata Card */}
                <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between text-slate-500 text-xs bg-slate-50 gap-4 font-sans">
                  <div className="flex items-center space-x-3">
                    <img
                      src={activePost.author.avatar}
                      alt={activePost.author.name}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-brand-green/10"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="font-display font-semibold text-slate-800 block leading-tight">
                        {language === 'zh' ? `撰写向导: ${activePost.author.name === 'Abid Ali' ? '阿里·阿比德' : '扎赫拉·汗'}` : `By ${activePost.author.name}`}
                      </span>
                      <span className="text-[10px] uppercase font-mono tracking-wider block text-brand-green font-bold">
                        {language === 'zh' ? '特等高山高阶探路向导' : 'Specialized Mountain Lead'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 text-slate-400 mr-1.5" />
                      {activePost.date.replace('May 12, 2026', '2026年5月12日').replace('October 24, 2026', '2026年10月24日')}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 text-slate-400 mr-1.5" />
                      {activePost.readTime.replace('min read', language === 'zh' ? '分钟阅读速度' : 'min read')}
                    </span>
                    <span className="flex items-center text-emerald-650 font-bold">
                      <BookOpen className="h-4 w-4 mr-1.5" />
                      {language === 'zh' ? '官方安全核准指南' : 'Verified Packguide'}
                    </span>
                  </div>
                </div>

                {/* Post Content Body */}
                <div className="p-6 md:p-8 max-w-none font-sans">
                  <div className="text-slate-700 text-sm md:text-base mb-8 whitespace-pre-line leading-relaxed font-sans font-normal">
                    {translatedActive.content}
                  </div>
                  
                  {/* Embedded AR/VR Previews Widget */}
                  <BlogVRPreviews />

                  <div className="border-t border-slate-100 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-sans">
                    <div className="flex items-center space-x-4">
                      <img
                        src={activePost.author.avatar}
                        alt={activePost.author.name}
                        className="h-14 w-14 rounded-2xl object-cover ring-2 ring-brand-green/10"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-display font-black text-slate-800 text-sm">
                          {language === 'zh' ? `主编札记: ${activePost.author.name === 'Abid Ali' ? '阿里·阿比德' : '扎赫拉·汗'}` : `Written by ${activePost.author.name}`}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 max-w-md">
                          {language === 'zh' 
                            ? '阿比德和扎赫拉在喀喇昆仑进行极限特种活动行迹已有逾十四载，多次无氧攀登乔戈里侧翼，累计率引数百名境外科考、摄影与徒步专家深度穿越，无一差错。' 
                            : 'Abid and Zahra have trekked the Karakorams for over a decade, helping hundreds of tourists complete beautiful peaks securely.'}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedPostId(null);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-brand-green hover:bg-brand-green hover:text-white hover:border-brand-green transition-all cursor-pointer"
                    >
                      {language === 'zh' ? '阅读所有科学档案馆' : 'View All Guides'}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })() : (
            // Blog list catalog Grid
            <motion.div
              key="post-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              {/* Heading */}
              <div className="text-center max-w-2xl mx-auto">
                <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block mb-2">
                  {t.blog.badge}
                </span>
                <h2 className="font-display font-black text-3xl md:text-4xl text-brand-green leading-tight">
                  {t.blog.title}
                </h2>
                <p className="text-sm text-slate-500 mt-2 font-sans">
                  {t.blog.desc}
                </p>
              </div>

              {/* Grid roster */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {BLOGS_DATA.map((blog) => {
                  const translatedBlog = getTranslatedBlog(blog.id, blog);
                  return (
                    <motion.div
                      key={blog.id}
                      className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full group cursor-pointer"
                      whileHover={{ y: -5 }}
                      onClick={() => {
                        setSelectedPostId(blog.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      id={`blog-card-${blog.id}`}
                    >
                      {/* Cover image wrapper */}
                      <div className="relative h-56 overflow-hidden bg-slate-100">
                        <img
                          src={blog.image}
                          alt={translatedBlog.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-4 left-4 bg-brand-green/90 text-white rounded-full px-3.5 py-1 text-[10px] font-bold font-mono tracking-wider uppercase">
                          {translatedBlog.category}
                        </span>
                      </div>

                      {/* Blog details block */}
                      <div className="p-6 flex flex-col flex-grow font-sans">
                        <div className="flex items-center text-[10px] text-slate-400 font-mono space-x-4 mb-2">
                          <span className="flex items-center">
                            <Clock className="h-3.5 w-3.5 mr-1" />
                            {blog.readTime.replace('min read', language === 'zh' ? '分钟阅读' : 'min read')}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-3.5 w-3.5 mr-1" />
                            {blog.date.replace('May 12, 2026', '2026-05-12').replace('October 24, 2026', '2026-10-24')}
                          </span>
                        </div>

                        <h3 className="font-display font-black text-lg text-brand-green group-hover:text-brand-apricot transition-colors line-clamp-2 leading-snug mb-3 cursor-pointer">
                          {translatedBlog.title}
                        </h3>

                        <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed mb-6 flex-grow">
                          {translatedBlog.excerpt}
                        </p>

                        <div className="border-t border-slate-100 pt-4 flex items-center justify-between mt-auto">
                          <div className="flex items-center space-x-2.5">
                            <img
                              src={blog.author.avatar}
                              alt={blog.author.name}
                              className="h-8 w-8 rounded-full object-cover ring-2 ring-slate-100"
                              referrerPolicy="no-referrer"
                            />
                            <span className="text-xs font-display font-bold text-slate-700">
                              {language === 'zh' ? `${blog.author.name === 'Abid Ali' ? '阿里·阿比德' : '扎赫拉·汗'}` : blog.author.name}
                            </span>
                          </div>

                          <button
                            className="text-xs font-display font-bold text-brand-green group-hover:text-brand-apricot transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <span>{t.blog.readMore}</span>
                            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Action Banner */}
              <div className="bg-brand-green text-white p-8 rounded-3xl max-w-4xl mx-auto shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 font-sans">
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-lg">
                    {language === 'zh' ? '正在筹备前往乔戈里或罕萨的行程？' : 'Looking for specific trekking routes?'}
                  </h4>
                  <p className="text-xs text-slate-300">
                    {language === 'zh' 
                      ? '我们每两周会通过邮件推送全新测定的山道天气、军警通行政策以及安全指南。' 
                      : 'We post newly charted trails, pass maps, and permit instructions every other week.'}
                  </p>
                </div>
                <div className="flex items-center space-x-3 w-full md:w-auto shrink-0">
                  <input
                    type="email"
                    placeholder={language === 'zh' ? '输入接收邮箱' : 'Enter email address'}
                    className="px-4 py-2.5 rounded-xl bg-white/10 text-white placeholder-slate-400 text-xs border border-white/10 focus:outline-none focus:ring-1 focus:ring-brand-apricot w-full md:w-56"
                  />
                  <button
                    onClick={() => alert(language === 'zh' ? '远征快报注册成功！西北探索感谢您的加入。' : 'Warm welcomes! You are successfully registered on our adventure alert wire.')}
                    className="bg-brand-apricot hover:bg-brand-apricot-dark text-slate-950 text-xs font-bold px-5 py-2.5 rounded-xl transition-all font-display shrink-0 cursor-pointer active:scale-95"
                  >
                    {language === 'zh' ? '订阅资讯' : 'Subscribe'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

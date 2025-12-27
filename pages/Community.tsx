
import React, { useState, useRef } from 'react';
import { MessageSquare, Heart, Share2, Send, Image as ImageIcon, Smile, X, Video, Play, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { MOCK_POSTS, MOCK_USERS } from '../constants';
import { SocialPost, PostComment, User } from '../types';
import { ChatModal } from '../components/ChatModal';

interface CommunityProps {
  currentUser: User | null;
}

export const Community: React.FC<CommunityProps> = ({ currentUser }) => {
  const [posts, setPosts] = useState<SocialPost[]>(MOCK_POSTS);
  const [postContent, setPostContent] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<{ url: string; type: 'image' | 'video' }[]>([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  // Interaction State
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [activeChatUser, setActiveChatUser] = useState<User | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const emojis = ['🚀', '✨', '💻', '🎨', '🔥', '💡', '🤝', '🥳', '🙌', '🤖'];

  const handlePost = () => {
    if (!currentUser) return alert('Please sign in to post!');
    if (!postContent.trim() && attachedFiles.length === 0) return;

    const newPost: SocialPost = {
      id: `p-${Date.now()}`,
      author: currentUser,
      content: postContent,
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
      commentList: [],
      media: attachedFiles
    };

    setPosts([newPost, ...posts]);
    setPostContent('');
    setAttachedFiles([]);
    setShowEmojiPicker(false);
  };

  const handleLike = (postId: string) => {
    if (!currentUser) return alert('Please sign in to like!');
    const newLiked = new Set(likedPosts);
    const isLiked = newLiked.has(postId);
    
    if (isLiked) {
      newLiked.delete(postId);
    } else {
      newLiked.add(postId);
    }
    
    setLikedPosts(newLiked);
    
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return { ...post, likes: isLiked ? post.likes - 1 : post.likes + 1 };
      }
      return post;
    }));
  };

  const toggleComments = (postId: string) => {
    const newExpanded = new Set(expandedComments);
    if (newExpanded.has(postId)) {
      newExpanded.delete(postId);
    } else {
      newExpanded.add(postId);
    }
    setExpandedComments(newExpanded);
  };

  const handleCommentSubmit = (postId: string) => {
    if (!currentUser) return alert('Please sign in to comment!');
    const content = commentInputs[postId];
    if (!content || !content.trim()) return;

    const newComment: PostComment = {
      id: `c-${Date.now()}`,
      author: currentUser,
      content: content.trim(),
      timestamp: 'Just now'
    };

    setPosts(posts.map(post => {
      if (post.id === postId) {
        const existingComments = post.commentList || [];
        return {
          ...post,
          comments: post.comments + 1,
          commentList: [...existingComments, newComment]
        };
      }
      return post;
    }));

    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAttachedFiles([...attachedFiles, { url, type }]);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachedFiles(attachedFiles.filter((_, i) => i !== index));
  };

  const addEmoji = (emoji: string) => {
    setPostContent(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-2xl mx-auto">
      <div className="mb-10">
        <h2 className="text-4xl font-black mb-4 text-white">The Community</h2>
        <p className="text-slate-400">Share ideas, ask questions, and celebrate wins with the Innovative Minds community.</p>
      </div>

      {/* Post Box */}
      <div className="glass rounded-[2.5rem] p-6 mb-12 border border-white/10 shadow-2xl relative">
        <div className="flex gap-4">
          <img src={currentUser?.avatar || 'https://picsum.photos/seed/guest/100'} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-purple-500/20" alt="Avatar" />
          <div className="flex-1">
            <textarea 
              className="w-full bg-transparent text-white outline-none resize-none text-lg min-h-[100px] placeholder:text-slate-600"
              placeholder={currentUser ? "What's on your mind?" : "Sign in to share your thoughts..."}
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              disabled={!currentUser}
            />

            {/* Attachment Previews */}
            {attachedFiles.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-4">
                {attachedFiles.map((file, i) => (
                  <div key={i} className="relative w-24 h-24 rounded-2xl overflow-hidden group">
                    {file.type === 'image' ? (
                      <img src={file.url} className="w-full h-full object-cover" alt="Attachment" />
                    ) : (
                      <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                        <Video className="text-purple-400" />
                      </div>
                    )}
                    <button 
                      onClick={() => removeAttachment(i)}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex gap-1 relative">
                <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={(e) => handleFileChange(e, 'image')} />
                <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={(e) => handleFileChange(e, 'video')} />
                
                <button onClick={() => fileInputRef.current?.click()} className="p-3 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-purple-400" title="Attach Image" disabled={!currentUser}>
                  <ImageIcon size={20} />
                </button>
                <button onClick={() => videoInputRef.current?.click()} className="p-3 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-blue-400" title="Attach Video" disabled={!currentUser}>
                  <Video size={20} />
                </button>
                <button onClick={() => setShowEmojiPicker(!showEmojiPicker)} className="p-3 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-amber-400" title="Add Emoji" disabled={!currentUser}>
                  <Smile size={20} />
                </button>

                {showEmojiPicker && (
                  <div className="absolute top-full left-0 mt-2 p-3 glass border border-white/10 rounded-2xl flex gap-2 z-50 animate-in fade-in slide-in-from-top-2">
                    {emojis.map(e => (
                      <button key={e} onClick={() => addEmoji(e)} className="text-xl hover:scale-125 transition-transform">{e}</button>
                    ))}
                  </div>
                )}
              </div>
              
              <button 
                onClick={handlePost}
                disabled={!currentUser || (!postContent.trim() && attachedFiles.length === 0)}
                className="px-6 py-3 bg-purple-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-8">
        {posts.map(post => {
          const isLiked = likedPosts.has(post.id);
          const isExpanded = expandedComments.has(post.id);
          const isMe = currentUser && post.author.id === currentUser.id;

          return (
            <div key={post.id} className="glass rounded-[2.5rem] p-8 border border-white/5 shadow-xl animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <img src={post.author.avatar} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white/5" alt={post.author.name} />
                  <div>
                    <h4 className="font-bold text-white">{post.author.name}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{post.author.role} • {post.timestamp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!isMe && currentUser && (
                    <button 
                      onClick={() => setActiveChatUser(post.author)}
                      className="p-3 glass rounded-xl text-slate-400 hover:text-purple-400 transition-colors"
                      title="Direct Message"
                    >
                      <MessageCircle size={18} />
                    </button>
                  )}
                  <button className="text-slate-600 hover:text-purple-400 transition-colors px-2 py-1">•••</button>
                </div>
              </div>

              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                {post.content}
              </p>

              {post.media && post.media.length > 0 && (
                <div className="grid grid-cols-1 gap-4 mb-8 rounded-3xl overflow-hidden border border-white/5">
                  {post.media.map((file, idx) => (
                    <div key={idx} className="relative group/media">
                      {file.type === 'image' ? (
                        <img src={file.url} className="w-full max-h-[400px] object-cover" alt="Post attachment" />
                      ) : (
                        <div className="relative aspect-video bg-black flex items-center justify-center">
                          <video src={file.url} className="w-full h-full" controls />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex gap-6">
                  <button 
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 font-bold group transition-colors ${isLiked ? 'text-red-500' : 'text-slate-500 hover:text-red-500'}`}
                  >
                    <div className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${isLiked ? 'bg-red-500/10' : 'group-hover:bg-red-500/10'}`}>
                      <Heart size={20} className={isLiked ? "fill-red-500" : ""} />
                    </div>
                    {post.likes}
                  </button>
                  <button 
                    onClick={() => toggleComments(post.id)}
                    className={`flex items-center gap-2 font-bold group transition-colors ${isExpanded ? 'text-blue-500' : 'text-slate-500 hover:text-blue-500'}`}
                  >
                    <div className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${isExpanded ? 'bg-blue-500/10' : 'group-hover:bg-blue-500/10'}`}>
                      <MessageSquare size={20} />
                    </div>
                    {post.comments}
                  </button>
                </div>
                <button className="flex items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors font-bold group">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl group-hover:bg-purple-500/10 transition-colors">
                    <Share2 size={20} />
                  </div>
                </button>
              </div>

              {/* Comments Section */}
              {isExpanded && (
                <div className="mt-8 pt-8 border-t border-white/5 space-y-6 animate-in slide-in-from-top-4 duration-300">
                  {/* Comment Input */}
                  <div className="flex gap-4 mb-8">
                    <img src={currentUser?.avatar || 'https://picsum.photos/seed/guest/100'} className="w-10 h-10 rounded-xl object-cover" alt="My avatar" />
                    <div className="flex-1 relative">
                      <input 
                        type="text"
                        placeholder={currentUser ? "Write a comment..." : "Sign in to comment"}
                        className="w-full glass py-3 px-5 rounded-2xl text-white text-sm outline-none focus:ring-2 focus:ring-purple-500 pr-12"
                        value={commentInputs[post.id] || ''}
                        onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                        onKeyDown={(e) => e.key === 'Enter' && handleCommentSubmit(post.id)}
                        disabled={!currentUser}
                      />
                      <button 
                        onClick={() => handleCommentSubmit(post.id)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-300 transition-colors"
                        disabled={!currentUser}
                      >
                        <Send size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Comment List */}
                  {post.commentList && post.commentList.length > 0 ? (
                    <div className="space-y-6">
                      {post.commentList.map(comment => (
                        <div key={comment.id} className="flex gap-4 animate-in fade-in">
                          <img src={comment.author.avatar} className="w-10 h-10 rounded-xl object-cover" alt={comment.author.name} />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-sm text-white">{comment.author.name}</span>
                              <span className="text-[10px] text-slate-500 uppercase font-bold">{comment.timestamp}</span>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed">{comment.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-slate-600 text-sm py-4 italic">No comments yet. Be the first to start the conversation!</p>
                  )}
                </div>
              )}

              {/* Toggle Buttons */}
              {!isExpanded && post.comments > 0 && (
                <button 
                  onClick={() => toggleComments(post.id)}
                  className="mt-4 w-full flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-300 transition-colors py-2"
                >
                  View {post.comments} {post.comments === 1 ? 'comment' : 'comments'}
                  <ChevronDown size={14} />
                </button>
              )}
              {isExpanded && (
                <button 
                  onClick={() => toggleComments(post.id)}
                  className="mt-6 w-full flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Hide comments
                  <ChevronUp size={14} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {activeChatUser && (
        <ChatModal 
          recipient={activeChatUser} 
          onClose={() => setActiveChatUser(null)} 
        />
      )}
    </div>
  );
};

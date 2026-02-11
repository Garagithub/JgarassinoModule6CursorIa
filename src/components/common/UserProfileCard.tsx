import React from 'react';
import { Avatar } from './Avatar';
import { StatItem } from './StatItem';
import { Button } from './Button';
import type { UserProfile, UserProfileAction } from '../../types/user';

interface UserProfileCardProps {
  user: UserProfile;
  actions?: UserProfileAction;
  variant?: 'default' | 'compact';
}

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  actions,
  variant = 'default',
}) => {
  const {
    name,
    username,
    avatarUrl,
    bio,
    stats,
    isFollowing,
    isOwnProfile,
    website,
    location,
    joinedDate,
  } = user;

  const {
    onFollow,
    onMessage,
    onEditProfile,
    onFollowersClick,
    onFollowingClick,
    onPostsClick,
  } = actions || {};

  const isCompact = variant === 'compact';

  return (
    <article
      className="bg-white rounded-xl shadow-lg overflow-hidden max-w-4xl mx-auto"
      role="region"
      aria-label="User profile"
    >
      {/* Header/Cover Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-32 md:h-48" />

      {/* Profile Content */}
      <div className="px-4 sm:px-6 lg:px-8 pb-8">
        {/* Avatar and Primary Actions */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 sm:-mt-20 mb-4">
          {/* Avatar */}
          <div className="mb-4 sm:mb-0">
            <Avatar
              src={avatarUrl}
              alt={`${name}'s profile picture`}
              size="2xl"
              className="border-4 border-white shadow-xl"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 sm:mb-4">
            {isOwnProfile ? (
              <Button
                onClick={onEditProfile}
                variant="outline"
                aria-label="Edit your profile"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
                Edit Profile
              </Button>
            ) : (
              <>
                <Button
                  onClick={onFollow}
                  variant={isFollowing ? 'secondary' : 'primary'}
                  aria-label={isFollowing ? 'Unfollow user' : 'Follow user'}
                  aria-pressed={isFollowing}
                >
                  {isFollowing ? (
                    <>
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Following
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      Follow
                    </>
                  )}
                </Button>
                <Button
                  onClick={onMessage}
                  variant="outline"
                  aria-label="Send message to user"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                  Message
                </Button>
              </>
            )}
          </div>
        </div>

        {/* User Info */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
            {name}
          </h1>
          <p className="text-gray-600 text-sm md:text-base mb-3">
            @{username}
          </p>

          {bio && (
            <p className="text-gray-800 text-base leading-relaxed mb-4 max-w-2xl">
              {bio}
            </p>
          )}

          {/* Additional Info */}
          {!isCompact && (
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              {location && (
                <div className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{location}</span>
                </div>
              )}
              {website && (
                <a
                  href={website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                    />
                  </svg>
                  <span>{website.replace(/^https?:\/\//, '')}</span>
                </a>
              )}
              {joinedDate && (
                <div className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Joined {joinedDate}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Stats */}
        <div
          className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-6 pt-6 border-t border-gray-200"
          role="list"
          aria-label="User statistics"
        >
          <div role="listitem">
            <StatItem
              label="Posts"
              value={stats.posts}
              onClick={onPostsClick}
            />
          </div>
          <div role="listitem">
            <StatItem
              label="Followers"
              value={stats.followers}
              onClick={onFollowersClick}
            />
          </div>
          <div role="listitem">
            <StatItem
              label="Following"
              value={stats.following}
              onClick={onFollowingClick}
            />
          </div>
        </div>
      </div>
    </article>
  );
};
